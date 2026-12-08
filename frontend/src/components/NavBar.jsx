import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function NavBar() {
  const { customer, token, role, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate('/');
  }

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <Link to={token ? '/my-parcels' : '/'} className="brand">
          SwiftParcel
        </Link>

        <nav className="nav-links">
          {!token && <Link to="/">Login</Link>}
          {token && (
            <>
              <Link to="/book">Book Parcel</Link>
              <Link to="/my-parcels">My Parcels</Link>
              {role === 'agent' && <Link to="/agent">Agent Panel</Link>}
              <span className="nav-user">
                {customer?.name} ({role})
              </span>
              <button type="button" className="btn-secondary" onClick={handleLogout}>
                Logout
              </button>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
