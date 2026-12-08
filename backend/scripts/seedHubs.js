require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('../config/db');
const Hub = require('../models/Hub');

const FICTIONAL_HUBS = [
  {
    name: 'SwiftParcel Anand Central',
    city: 'Anand',
    pincode: '388001',
    isOperational: true,
  },
  {
    name: 'SwiftParcel Ahmedabad West',
    city: 'Ahmedabad',
    pincode: '380015',
    isOperational: true,
  },
  {
    name: 'SwiftParcel Surat South',
    city: 'Surat',
    pincode: '395007',
    isOperational: false,
  },
];

async function seedHubs() {
  try {
    await connectDB();

    for (const hub of FICTIONAL_HUBS) {
      await Hub.findOneAndUpdate(
        { name: hub.name, pincode: hub.pincode },
        hub,
        { upsert: true, new: true, runValidators: true }
      );
    }

    const total = await Hub.countDocuments();
    console.log(`Seeded hubs successfully. Total hubs in collection: ${total}`);
    process.exit(0);
  } catch (err) {
    console.error('Hub seed failed:', err.message);
    process.exit(1);
  } finally {
    if (mongoose.connection.readyState !== 0) {
      await mongoose.disconnect();
    }
  }
}

seedHubs();
