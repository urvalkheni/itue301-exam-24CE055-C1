const STATUS_COLORS = {
  booked: { bg: '#dbeafe', color: '#1d4ed8' },
  'in-transit': { bg: '#ffedd5', color: '#c2410c' },
  'out-for-delivery': { bg: '#ede9fe', color: '#6d28d9' },
  delivered: { bg: '#dcfce7', color: '#15803d' },
  cancelled: { bg: '#e2e8f0', color: '#475569' },
};

export default function ParcelCard({
  trackingId,
  destinationCity,
  weightKg,
  serviceType,
  status,
  charge,
  onCancel,
}) {
  const badgeStyle = STATUS_COLORS[status] || STATUS_COLORS.cancelled;

  return (
    <article className="parcel-card">
      <div className="parcel-card-header">
        <strong className="tracking-id">{trackingId}</strong>
        <div className="parcel-badges">
          {serviceType === 'express' && <span className="express-tag">EXPRESS</span>}
          <span
            className="status-badge"
            style={{ backgroundColor: badgeStyle.bg, color: badgeStyle.color }}
          >
            {status}
          </span>
        </div>
      </div>

      <dl className="parcel-details">
        <div>
          <dt>Destination</dt>
          <dd>{destinationCity}</dd>
        </div>
        <div>
          <dt>Weight</dt>
          <dd>{weightKg} kg</dd>
        </div>
        <div>
          <dt>Service</dt>
          <dd>{serviceType}</dd>
        </div>
        <div>
          <dt>Charge</dt>
          <dd>₹{charge}</dd>
        </div>
      </dl>

      {status === 'booked' && (
        <div className="parcel-card-actions">
          <button
            type="button"
            className="btn-danger"
            onClick={() => onCancel(trackingId)}
          >
            Cancel
          </button>
        </div>
      )}
    </article>
  );
}
