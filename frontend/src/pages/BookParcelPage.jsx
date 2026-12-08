import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { apiRequest } from '../api/client.js';
import { useAuth } from '../context/AuthContext.jsx';

export default function BookParcelPage() {
  const [hubs, setHubs] = useState([]);
  const [hubsLoading, setHubsLoading] = useState(true);
  const [originHubId, setOriginHubId] = useState('');
  const [destinationCity, setDestinationCity] = useState('');
  const [weightKg, setWeightKg] = useState('2');
  const [serviceType, setServiceType] = useState('standard');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [bookedTrackingId, setBookedTrackingId] = useState('');
  const { token, logout } = useAuth();
  const navigate = useNavigate();

  // Derived during render from controlled state (never stored in separate state)
  const parsedWeight = Number(weightKg);
  const estimatedCharge =
    Number.isFinite(parsedWeight) && parsedWeight > 0
      ? Math.round((50 + 20 * parsedWeight) * (serviceType === 'express' ? 1.5 : 1))
      : 0;

  useEffect(() => {
    let active = true;
    async function loadHubs() {
      try {
        const data = await apiRequest('/hubs');
        if (!active) return;
        const list = data.hubs || [];
        setHubs(list);
        const firstOpen = list.find((h) => h.isOperational) || list[0];
        if (firstOpen) {
          setOriginHubId(firstOpen._id);
        }
      } catch (err) {
        if (active) {
          setError(err.message || 'Unable to load hubs.');
        }
      } finally {
        if (active) {
          setHubsLoading(false);
        }
      }
    }
    loadHubs();
    return () => {
      active = false;
    };
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setBookedTrackingId('');
    setSubmitting(true);

    try {
      const data = await apiRequest('/parcels', {
        method: 'POST',
        token,
        body: {
          originHubId,
          destinationCity,
          weightKg: Number(weightKg),
          serviceType,
        },
      });
      setBookedTrackingId(data.parcel.trackingId);
      setDestinationCity('');
    } catch (err) {
      if (err.status === 401) {
        logout();
        navigate('/');
        return;
      }
      setError(err.message || 'Unable to book parcel.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="card">
      <h1>Book a Parcel</h1>
      <form onSubmit={handleSubmit} className="form-stack">
        <label>
          Origin Hub
          <select
            value={originHubId}
            onChange={(e) => setOriginHubId(e.target.value)}
            required
            disabled={hubsLoading}
          >
            {hubs.length === 0 && <option value="">Loading hubs…</option>}
            {hubs.map((hub) => (
              <option key={hub._id} value={hub._id}>
                {hub.name} ({hub.city}) {hub.isOperational ? '' : '— Closed'}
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

        {error && <p className="error-text">{error}</p>}

        <button type="submit" className="btn-primary" disabled={submitting || !originHubId}>
          {submitting ? 'Booking…' : 'Book Parcel'}
        </button>
      </form>

      {bookedTrackingId && (
        <p className="success-text">
          Parcel booked! Tracking ID: <strong>{bookedTrackingId}</strong>
        </p>
      )}
    </section>
  );
}
