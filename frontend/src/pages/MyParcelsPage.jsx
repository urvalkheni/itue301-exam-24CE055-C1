import { useCallback, useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { apiRequest } from '../api/client.js';
import ParcelCard from '../components/ParcelCard.jsx';
import { useAuth } from '../context/AuthContext.jsx';

const STATUS_OPTIONS = ['All', 'booked', 'in-transit', 'out-for-delivery', 'delivered', 'cancelled'];
const REFRESH_INTERVAL_MS = 15000;

export default function MyParcelsPage() {
  const [parcels, setParcels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [lastUpdated, setLastUpdated] = useState('');
  const inFlightRef = useRef(false);
  const { token, logout } = useAuth();
  const navigate = useNavigate();

  const fetchMyParcels = useCallback(
    async ({ background = false } = {}) => {
      if (!token || inFlightRef.current) return;
      inFlightRef.current = true;

      if (background) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }
      setError('');

      try {
        const data = await apiRequest('/parcels/my', { token });
        setParcels(data.parcels || []);
        setLastUpdated(new Date().toLocaleTimeString());
      } catch (err) {
        if (err.status === 401) {
          logout();
          navigate('/', { replace: true });
          return;
        }
        setError('Unable to load your parcels. Please try again.');
      } finally {
        inFlightRef.current = false;
        setLoading(false);
        setRefreshing(false);
      }
    },
    [token, logout, navigate]
  );

  useEffect(() => {
    fetchMyParcels();

    const intervalId = setInterval(() => {
      if (document.visibilityState === 'visible') {
        fetchMyParcels({ background: true });
      }
    }, REFRESH_INTERVAL_MS);

    return () => {
      clearInterval(intervalId);
    };
  }, [fetchMyParcels]);

  async function handleCancel(trackingId) {
    const target = parcels.find((p) => p.trackingId === trackingId);
    if (!target) return;

    try {
      const data = await apiRequest(`/parcels/${target._id}/cancel`, {
        method: 'PATCH',
        token,
      });
      setParcels((prev) =>
        prev.map((parcel) => (parcel._id === target._id ? data.parcel : parcel))
      );
    } catch (err) {
      if (err.status === 401) {
        logout();
        navigate('/', { replace: true });
        return;
      }
      setError(err.message || 'Unable to cancel parcel.');
    }
  }

  const filteredParcels =
    statusFilter === 'All'
      ? parcels
      : parcels.filter((parcel) => parcel.status === statusFilter);

  return (
    <section>
      <div className="page-header">
        <div>
          <h1>My Parcels</h1>
          <p className="muted live-note">
            Live status updates{lastUpdated ? ` · Updated ${lastUpdated}` : ''}
          </p>
        </div>

        <div className="header-controls">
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
          <button
            type="button"
            className="btn-outline"
            onClick={() => fetchMyParcels({ background: true })}
            disabled={loading || refreshing}
          >
            {refreshing ? 'Refreshing…' : 'Refresh'}
          </button>
        </div>
      </div>

      {loading && <p className="muted">Loading your parcels…</p>}
      {!loading && error && (
        <p className="error-text" role="alert">
          {error}
        </p>
      )}

      {!loading && !error && filteredParcels.length === 0 && (
        <p className="muted">No parcels match the selected filter.</p>
      )}

      {!loading && !error && filteredParcels.length > 0 && (
        <div className="parcel-grid">
          {filteredParcels.map((parcel) => (
            <ParcelCard
              key={parcel._id || parcel.trackingId}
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
