import { useState } from 'react';

const PLACEHOLDER_HUBS = [
  { _id: 'hub-anand', name: 'SwiftParcel Anand Central', city: 'Anand', isOperational: true },
  { _id: 'hub-amd', name: 'SwiftParcel Ahmedabad West', city: 'Ahmedabad', isOperational: true },
];

export default function BookParcelPage() {
  const [originHubId, setOriginHubId] = useState(PLACEHOLDER_HUBS[0]._id);
  const [destinationCity, setDestinationCity] = useState('');
  const [weightKg, setWeightKg] = useState('2');
  const [serviceType, setServiceType] = useState('standard');
  const [bookedTrackingId, setBookedTrackingId] = useState('');

  // Derived during render from controlled state (never stored in separate state)
  const parsedWeight = Number(weightKg);
  const estimatedCharge =
    Number.isFinite(parsedWeight) && parsedWeight > 0
      ? Math.round((50 + 20 * parsedWeight) * (serviceType === 'express' ? 1.5 : 1))
      : 0;

  function handleSubmit(e) {
    e.preventDefault();
    setBookedTrackingId('Preview ready — API connected in Phase 5');
  }

  return (
    <section className="card">
      <h1>Book a Parcel</h1>
      <form onSubmit={handleSubmit} className="form-stack">
        <label>
          Origin Hub
          <select value={originHubId} onChange={(e) => setOriginHubId(e.target.value)} required>
            {PLACEHOLDER_HUBS.map((hub) => (
              <option key={hub._id} value={hub._id}>
                {hub.name} ({hub.city})
              </option>
            ))}
          </select>
        </label>

        <label>
          Destination City
          <input
            type="text"
            value={destinationCity}
            onChange={(e) => setDestinationCity(e.target.value)}
            required
            placeholder="Vadodara"
          />
        </label>

        <label>
          Weight (kg)
          <input
            type="number"
            step="0.1"
            min="0.1"
            max="30"
            value={weightKg}
            onChange={(e) => setWeightKg(e.target.value)}
            required
          />
        </label>

        <label>
          Service Type
          <select value={serviceType} onChange={(e) => setServiceType(e.target.value)}>
            <option value="standard">Standard</option>
            <option value="express">Express (1.5x)</option>
          </select>
        </label>

        <p className="estimate-banner">
          Estimated charge: <strong>₹{estimatedCharge}</strong>
        </p>

        <button type="submit" className="btn-primary">
          Book Parcel
        </button>
      </form>

      {bookedTrackingId && <p className="success-text">{bookedTrackingId}</p>}
    </section>
  );
}
