import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { apiRequest } from '../api/client.js';
import { useAuth } from '../context/AuthContext.jsx';

const DESTINATION_CITIES = [
  'Ahmedabad',
  'Surat',
  'Vadodara',
  'Rajkot',
  'Gandhinagar',
  'Anand',
];

const CITY_COORDS = {
  anand: { lat: 22.5645, lon: 72.9289 },
  ahmedabad: { lat: 23.0225, lon: 72.5714 },
  surat: { lat: 21.1702, lon: 72.8311 },
  vadodara: { lat: 22.3072, lon: 73.1812 },
  rajkot: { lat: 22.3039, lon: 70.8022 },
  gandhinagar: { lat: 23.2156, lon: 72.6369 },
};

function haversineKm(lat1, lon1, lat2, lon2) {
  const toRad = (deg) => (deg * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  return 6371 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export default function BookParcelPage() {
  const [hubs, setHubs] = useState([]);
  const [hubsLoading, setHubsLoading] = useState(true);
  const [originHubId, setOriginHubId] = useState('');
  const [selectedCity, setSelectedCity] = useState('Vadodara');
  const [customCity, setCustomCity] = useState('');
  const [weightKg, setWeightKg] = useState('2');
  const [serviceType, setServiceType] = useState('standard');
  const [submitting, setSubmitting] = useState(false);
  const [locating, setLocating] = useState(false);
  const [hubHint, setHubHint] = useState('');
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

  const destinationCity = selectedCity === 'Other' ? customCity.trim() : selectedCity;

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

  function handleSuggestHub() {
    setHubHint('');
    if (!navigator.geolocation) {
      setHubHint('Browser location is unavailable here. Please choose an origin hub manually.');
      return;
    }

    const operationalWithCoords = hubs
      .filter((h) => h.isOperational)
      .map((h) => ({
        hub: h,
        coords: CITY_COORDS[String(h.city || '').trim().toLowerCase()],
      }))
      .filter((entry) => Boolean(entry.coords));

    if (operationalWithCoords.length === 0) {
      setHubHint('Not enough hub location data to suggest a hub. Please select one manually.');
      return;
    }

    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        let best = operationalWithCoords[0];
        let bestDist = haversineKm(latitude, longitude, best.coords.lat, best.coords.lon);

        for (const candidate of operationalWithCoords.slice(1)) {
          const dist = haversineKm(latitude, longitude, candidate.coords.lat, candidate.coords.lon);
          if (dist < bestDist) {
            best = candidate;
            bestDist = dist;
          }
        }

        setOriginHubId(best.hub._id);
        setHubHint(
          `Suggested nearest operational hub: ${best.hub.name} (${best.hub.city}). Confirm or change it above.`
        );
        setLocating(false);
      },
      () => {
        setHubHint('Location permission denied or unavailable. Please choose an origin hub manually.');
        setLocating(false);
      },
      { timeout: 8000 }
    );
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setBookedTrackingId('');

    if (!destinationCity) {
      setError('Please select or enter a destination city.');
      return;
    }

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
      if (selectedCity === 'Other') {
        setCustomCity('');
      }
    } catch (err) {
      if (err.status === 401) {
        logout();
        navigate('/', { replace: true });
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
      <p className="muted">Choose your origin hub, destination city, weight, and service speed.</p>

      <form onSubmit={handleSubmit} className="form-stack">
        <div className="form-grid-2">
          <div className="field-group">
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
            <div className="inline-actions">
              <button
                type="button"
                className="btn-outline"
                onClick={handleSuggestHub}
                disabled={hubsLoading || locating || hubs.length === 0}
              >
                {locating ? 'Locating…' : 'Suggest origin hub'}
              </button>
            </div>
            {hubHint && <p className="hint-text">{hubHint}</p>}
          </div>

          <div className="field-group">
            <label>
              Destination City
              <select
                value={selectedCity}
                onChange={(e) => setSelectedCity(e.target.value)}
                required
              >
                {DESTINATION_CITIES.map((city) => (
                  <option key={city} value={city}>
                    {city}
                  </option>
                ))}
                <option value="Other">Other city…</option>
              </select>
            </label>

            {selectedCity === 'Other' && (
              <label>
                Other Destination City
                <input
                  type="text"
                  value={customCity}
                  onChange={(e) => setCustomCity(e.target.value)}
                  required
                  placeholder="Enter city name (e.g. Bhavnagar)"
                />
              </label>
            )}
          </div>
        </div>

        <div className="form-grid-2">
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
        </div>

        <div className="booking-footer">
          <p className="estimate-banner">
            Estimated charge: <strong>₹{estimatedCharge}</strong>
          </p>
          <button type="submit" className="btn-primary" disabled={submitting || !originHubId}>
            {submitting ? 'Booking…' : 'Book Parcel'}
          </button>
        </div>

        {error && (
          <p className="error-text" role="alert">
            {error}
          </p>
        )}
      </form>

      {bookedTrackingId && (
        <p className="success-text" role="status">
          Parcel booked! Tracking ID: <strong>{bookedTrackingId}</strong>
        </p>
      )}
    </section>
  );
}
