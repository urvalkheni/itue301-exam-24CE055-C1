import { useState } from 'react';
import ParcelCard from '../components/ParcelCard.jsx';

const STATUS_OPTIONS = ['All', 'booked', 'in-transit', 'out-for-delivery', 'delivered', 'cancelled'];

export default function MyParcelsPage() {
  const [parcels, setParcels] = useState([]);
  const [statusFilter, setStatusFilter] = useState('All');

  const filteredParcels =
    statusFilter === 'All'
      ? parcels
      : parcels.filter((parcel) => parcel.status === statusFilter);

  function handleCancel(trackingId) {
    setParcels((prev) =>
      prev.map((parcel) =>
        parcel.trackingId === trackingId ? { ...parcel, status: 'cancelled' } : parcel
      )
    );
  }

  return (
    <section>
      <div className="page-header">
        <h1>My Parcels</h1>
        <label className="filter-control">
          Status:
          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
            {STATUS_OPTIONS.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </label>
      </div>

      {filteredParcels.length === 0 ? (
        <p className="muted">No parcels found. Book a parcel or connect the API in Phase 5.</p>
      ) : (
        <div className="parcel-grid">
          {filteredParcels.map((parcel) => (
            <ParcelCard
              key={parcel.trackingId}
              trackingId={parcel.trackingId}
              destinationCity={parcel.destinationCity}
              weightKg={parcel.weightKg}
              serviceType={parcel.serviceType}
              status={parcel.status}
              charge={parcel.charge}
              onCancel={handleCancel}
            />
          ))}
        </div>
      )}
    </section>
  );
}
