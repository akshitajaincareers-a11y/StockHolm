import React from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navbarStyle = {
    backgroundColor: '#1e293b',
    color: 'white',
    height: '60px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingLeft: '2rem',
    paddingRight: '2rem',
    boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
    marginBottom: '2rem',
  };

  const logoStyle = {
    fontSize: '1.5rem',
    fontWeight: 'bold',
    color: 'white',
    textDecoration: 'none',
  };

  const navMenuStyle = {
    display: 'flex',
    gap: '2rem',
    alignItems: 'center',
  };

  const navLinkStyle = ({ isActive }) => ({
    color: isActive ? '#3b82f6' : 'white',
    textDecoration: 'none',
    fontSize: '1rem',
    transition: 'color 0.3s',
    fontWeight: isActive ? '600' : '400',
    borderBottom: isActive ? '2px solid #3b82f6' : 'none',
    paddingBottom: '4px',
  });

  const logoutButtonStyle = {
    backgroundColor: '#ef4444',
    color: 'white',
    border: 'none',
    padding: '0.5rem 1rem',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '0.95rem',
    fontWeight: '500',
    transition: 'background-color 0.3s',
  };

  return (
    <nav style={navbarStyle}>
      {/* Logo */}
      <Link to="/" style={logoStyle}>
        StockFlow
      </Link>

      {/* Navigation Links and Logout */}
      <div style={navMenuStyle}>
        {isAuthenticated && (
          <>
            <NavLink to="/dashboard" style={navLinkStyle}>
              Dashboard
            </NavLink>
            <NavLink to="/products" style={navLinkStyle}>
              Products
            </NavLink>
            <button
              style={logoutButtonStyle}
              onMouseEnter={(e) => {
                e.target.style.backgroundColor = '#dc2626';
              }}
              onMouseLeave={(e) => {
                e.target.style.backgroundColor = '#ef4444';
              }}
              onClick={handleLogout}
            >
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
