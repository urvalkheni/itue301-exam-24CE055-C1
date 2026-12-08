const express = require('express');
const Customer = require('../models/Customer');
const Hub = require('../models/Hub');
const Parcel = require('../models/Parcel');
const parcelEvents = require('../events/parcelEvents');
const authGuard = require('../middleware/authGuard');
const authorize = require('../middleware/authorize');
const validateParcel = require('../middleware/validateParcel');

const router = express.Router();

const STATUS_FLOW = ['booked', 'in-transit', 'out-for-delivery', 'delivered'];

function calculateCharge(weightKg, serviceType = 'standard') {
  const multiplier = serviceType === 'express' ? 1.5 : 1;
  return Math.round((50 + 20 * weightKg) * multiplier);
}

function generateTrackingId() {
  const randomDigits = Math.floor(1000 + Math.random() * 9000);
  return `SP${Date.now()}${randomDigits}`;
}

// POST /api/v1/parcels — customer books a parcel
router.post('/', authGuard, authorize('customer'), validateParcel, async (req, res, next) => {
  try {
    const { originHubId, destinationCity, weightKg, serviceType = 'standard' } = req.body;

    if (!originHubId) {
      return res.status(400).json({
        success: false,
        message: 'originHubId is required',
      });
    }

    const [hub, customer] = await Promise.all([
      Hub.findById(originHubId),
      Customer.findById(req.user.id).select('email').lean(),
    ]);
    if (!hub || !hub.isOperational) {
      return res.status(400).json({
        success: false,
        message: 'Origin hub does not exist or is not operational',
      });
    }

    const charge = calculateCharge(weightKg, serviceType);
    const trackingId = generateTrackingId();

    const parcel = await Parcel.create({
      trackingId,
      customerId: req.user.id,
      originHubId: hub._id,
      destinationCity: destinationCity.trim(),
      weightKg,
      serviceType,
      charge,
      status: 'booked',
    });

    try {
      parcelEvents.emit('parcel-booked', {
        trackingId: parcel.trackingId,
        destinationCity: parcel.destinationCity,
        email: customer?.email || '',
      });
    } catch (emitErr) {
      console.error('Failed to emit parcel-booked event:', emitErr.message);
    }

    return res.status(201).json({
      success: true,
      parcel,
    });
  } catch (err) {
    return next(err);
  }
});

// GET /api/v1/parcels/my — customer's own parcels, newest first, populated origin hub
router.get('/my', authGuard, authorize('customer'), async (req, res, next) => {
  try {
    const parcels = await Parcel.find({ customerId: req.user.id })
      .sort({ createdAt: -1 })
      .populate('originHubId', 'name city');

    return res.status(200).json({
      success: true,
      parcels,
    });
  } catch (err) {
    return next(err);
  }
});

// PATCH /api/v1/parcels/:id/cancel — owner-only cancellation while booked
router.patch('/:id/cancel', authGuard, authorize('customer'), async (req, res, next) => {
  try {
    const parcel = await Parcel.findById(req.params.id);
    if (!parcel) {
      return res.status(404).json({
        success: false,
        message: 'Parcel not found',
      });
    }

    if (parcel.customerId.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: 'Forbidden: you can only cancel your own parcels',
      });
    }

    if (parcel.status !== 'booked') {
      return res.status(400).json({
        success: false,
        message: 'Only booked parcels can be cancelled',
      });
    }

    const updated = await Parcel.findOneAndUpdate(
      { _id: req.params.id, customerId: req.user.id, status: 'booked' },
      { status: 'cancelled' },
      { new: true }
    ).populate('originHubId', 'name city');

    if (!updated) {
      return res.status(400).json({
        success: false,
        message: 'Parcel status changed concurrently and cannot be cancelled',
      });
    }

    return res.status(200).json({
      success: true,
      parcel: updated,
    });
  } catch (err) {
    return next(err);
  }
});

// PATCH /api/v1/parcels/:id/status — agent advances parcel status one step at a time
router.patch('/:id/status', authGuard, authorize('agent'), async (req, res, next) => {
  try {
    const parcel = await Parcel.findById(req.params.id);
    if (!parcel) {
      return res.status(404).json({
        success: false,
        message: 'Parcel not found',
      });
    }

    const currentIndex = STATUS_FLOW.indexOf(parcel.status);
    if (currentIndex === -1 || currentIndex >= STATUS_FLOW.length - 1) {
      return res.status(400).json({
        success: false,
        message: `Cannot advance parcel from status '${parcel.status}'`,
      });
    }

    const requestedStatus = req.body?.status;
    const nextStatus = requestedStatus || STATUS_FLOW[currentIndex + 1];
    const nextIndex = STATUS_FLOW.indexOf(nextStatus);

    if (nextIndex !== currentIndex + 1) {
      return res.status(400).json({
        success: false,
        message: `Invalid status transition from '${parcel.status}' to '${nextStatus}'`,
      });
    }

    const updated = await Parcel.findOneAndUpdate(
      { _id: req.params.id, status: parcel.status },
      { status: nextStatus },
      { new: true }
    ).populate('originHubId', 'name city');

    if (!updated) {
      return res.status(409).json({
        success: false,
        message: 'Parcel status was updated concurrently; please retry',
      });
    }

    return res.status(200).json({
      success: true,
      parcel: updated,
    });
  } catch (err) {
    return next(err);
  }
});

module.exports = router;
module.exports.calculateCharge = calculateCharge;
