import React, { useEffect, useState } from 'react';
import axios from '../api/axios';
import { useAuth } from '../context/AuthContext';

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalProducts: 0,
    totalQuantity: 0,
    lowStockItems: [],
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { user } = useAuth();

  useEffect(() => {
    fetchDashboardStats();
  }, []);

  const fetchDashboardStats = async () => {
    try {
      setLoading(true);
      const response = await axios.get('/products/dashboard');
      setStats(response.data);
      setError('');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch dashboard stats');
      console.error('Dashboard fetch error:', err);
    } finally {
      setLoading(false);
    }
  };

  const containerStyle = {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '2rem',
  };

  const welcomeStyle = {
    marginBottom: '2rem',
  };

  const titleStyle = {
    fontSize: '2rem',
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: '0.5rem',
  };

  const subtitleStyle = {
    fontSize: '0.95rem',
    color: '#64748b',
  };

  const errorStyle = {
    color: '#dc2626',
    fontSize: '0.95rem',
    marginBottom: '1.5rem',
    padding: '1rem',
    backgroundColor: '#fee2e2',
    borderRadius: '4px',
  };

  const loadingStyle = {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '50vh',
    fontSize: '1.2rem',
    color: '#7f8c8d',
  };

  const statsGridStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: '1.5rem',
    marginBottom: '2rem',
  };

  const getCardStyle = (borderColor) => ({
    background: 'white',
    padding: '1.5rem',
    borderRadius: '8px',
    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.08)',
    borderLeft: `4px solid ${borderColor}`,
    transition: 'transform 0.2s',
  });

  const cardIconStyle = {
    fontSize: '2rem',
    marginBottom: '0.5rem',
  };

  const cardTitleStyle = {
    fontSize: '0.85rem',
    color: '#64748b',
    fontWeight: '500',
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
    marginBottom: '0.5rem',
  };

  const cardValueStyle = {
    fontSize: '2rem',
    fontWeight: 'bold',
    color: '#1e293b',
  };

  const lowStockSectionStyle = {
    background: 'white',
    padding: '2rem',
    borderRadius: '8px',
    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.08)',
  };

  const sectionTitleStyle = {
    fontSize: '1.25rem',
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: '1.5rem',
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
  };

  const emptyStateStyle = {
    textAlign: 'center',
    padding: '2rem',
    color: '#64748b',
    fontSize: '1rem',
  };

  const tableStyle = {
    width: '100%',
    borderCollapse: 'collapse',
  };

  const tableHeaderStyle = {
    backgroundColor: '#f1f5f9',
    borderBottom: '2px solid #cbd5e1',
  };

  const tableHeaderCellStyle = {
    padding: '1rem',
    textAlign: 'left',
    fontWeight: '600',
    color: '#1e293b',
    fontSize: '0.9rem',
  };

  const tableRowStyle = {
    borderBottom: '1px solid #e2e8f0',
  };

  const tableRowHoverStyle = {
    backgroundColor: '#f8fafc',
  };

  const tableCellStyle = {
    padding: '1rem',
    color: '#1e293b',
  };

  const getQuantityCellStyle = (quantity, threshold) => {
    if (quantity === 0) {
      return {
        ...tableCellStyle,
        backgroundColor: '#fee2e2',
        fontWeight: 'bold',
        color: '#dc2626',
      };
    } else if (quantity <= threshold) {
      return {
        ...tableCellStyle,
        backgroundColor: '#fef3c7',
        fontWeight: 'bold',
        color: '#b45309',
      };
    }
    return tableCellStyle;
  };

  if (loading) {
    return (
      <div style={containerStyle}>
        <div style={loadingStyle}>Loading...</div>
      </div>
    );
  }

  return (
    <div style={containerStyle}>
      {/* Welcome Section */}
      <div style={welcomeStyle}>
        <h1 style={titleStyle}>Dashboard</h1>
        <p style={subtitleStyle}>Welcome back, {user?.email || 'User'}!</p>
      </div>

      {/* Error Message */}
      {error && <div style={errorStyle}>{error}</div>}

      {/* Stats Cards */}
      <div style={statsGridStyle}>
        {/* Total Products Card */}
        <div style={getCardStyle('#3b82f6')}>
          <div style={cardIconStyle}>📦</div>
          <div style={cardTitleStyle}>Total Products</div>
          <div style={cardValueStyle}>{stats.totalProducts}</div>
        </div>

        {/* Total Stock Card */}
        <div style={getCardStyle('#10b981')}>
          <div style={cardIconStyle}>📊</div>
          <div style={cardTitleStyle}>Total Stock</div>
          <div style={cardValueStyle}>{stats.totalQuantity}</div>
        </div>

        {/* Low Stock Items Card */}
        <div style={getCardStyle('#ef4444')}>
          <div style={cardIconStyle}>⚠️</div>
          <div style={cardTitleStyle}>Low Stock Items</div>
          <div style={cardValueStyle}>{stats.lowStockItems.length}</div>
        </div>
      </div>

      {/* Low Stock Alert Section */}
      <div style={lowStockSectionStyle}>
        <h2 style={sectionTitleStyle}>⚠️ Low Stock Alert</h2>

        {stats.lowStockItems.length === 0 ? (
          <div style={emptyStateStyle}>All products are well stocked ✅</div>
        ) : (
          <table style={tableStyle}>
            <thead style={tableHeaderStyle}>
              <tr>
                <th style={tableHeaderCellStyle}>Product Name</th>
                <th style={tableHeaderCellStyle}>SKU</th>
                <th style={tableHeaderCellStyle}>Quantity</th>
                <th style={tableHeaderCellStyle}>Threshold</th>
              </tr>
            </thead>
            <tbody>
              {stats.lowStockItems.map((item, index) => (
                <tr key={item.id || index} style={tableRowStyle}>
                  <td style={tableCellStyle}>{item.name}</td>
                  <td style={tableCellStyle}>
                    <span
                      style={{
                        backgroundColor: '#f1f5f9',
                        padding: '0.25rem 0.75rem',
                        borderRadius: '4px',
                        fontSize: '0.85rem',
                        fontFamily: 'monospace',
                        fontWeight: '500',
                      }}
                    >
                      {item.sku}
                    </span>
                  </td>
                  <td style={getQuantityCellStyle(item.quantity, item.lowStockThreshold)}>
                    {item.quantity}
                  </td>
                  <td style={tableCellStyle}>{item.lowStockThreshold}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
