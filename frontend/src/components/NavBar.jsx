import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function NavBar() {
  const { customer, token, role, logout } = useAuth();
  const navigate = useNavigate();
  const isAgent = role === 'agent';

  function handleLogout() {
    logout();
    navigate('/', { replace: true });
  }

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <Link to={!token ? '/' : isAgent ? '/agent' : '/my-parcels'} className="brand">
          SwiftParcel
        </Link>

        {token && (
          <nav className="nav-links" aria-label="Main navigation">
            {isAgent ? (
              <NavLink to="/agent">Agent Panel</NavLink>
            ) : (
              <>
                <NavLink to="/book">Book Parcel</NavLink>
                <NavLink to="/my-parcels">My Parcels</NavLink>
              </>
            )}
            <span className="nav-user">{customer?.name}</span>
            <button type="button" className="btn-secondary" onClick={handleLogout}>
              Logout
            </button>
          </nav>
        )}
      </div>
    </header>
  );
}
