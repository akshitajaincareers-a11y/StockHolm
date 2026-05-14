import React, { useEffect, useState } from 'react';
import axios from '../api/axios';
import ProductModal from '../components/ProductModal';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [message, setMessage] = useState({ type: '', text: '' });
  const [saving, setSaving] = useState(false);

// eslint-disable-next-line react-hooks/exhaustive-deps
useEffect(() => {
  fetchProducts();
}, []);

  // Filter products client-side
  useEffect(() => {
    const filtered = products.filter((p) => {
      const search = searchTerm.toLowerCase();
      return p.name.toLowerCase().includes(search) || p.sku.toLowerCase().includes(search);
    });
    setFilteredProducts(filtered);
  }, [searchTerm, products]);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await axios.get('/products');
      setProducts(response.data || []);
    } catch (err) {
      showMessage('error', err.response?.data?.message || 'Failed to fetch products');
    } finally {
      setLoading(false);
    }
  };

  const handleAddProduct = () => {
    setEditingProduct(null);
    setModalOpen(true);
  };

  const handleEditProduct = (product) => {
    setEditingProduct(product);
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setEditingProduct(null);
  };

  const handleSaveProduct = async (formData) => {
    try {
      setSaving(true);
      if (editingProduct) {
        // Update existing product
        await axios.put(`/products/${editingProduct.id}`, formData);
        showMessage('success', 'Product updated successfully');
      } else {
        // Create new product
        await axios.post('/products', formData);
        showMessage('success', 'Product created successfully');
      }
      handleCloseModal();
      fetchProducts();
    } catch (err) {
      showMessage('error', err.response?.data?.message || 'Failed to save product');
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteProduct = async (productId, productName) => {
    if (!window.confirm(`Delete "${productName}"? This action cannot be undone.`)) {
      return;
    }

    try {
      await axios.delete(`/products/${productId}`);
      showMessage('success', 'Product deleted successfully');
      fetchProducts();
    } catch (err) {
      showMessage('error', err.response?.data?.message || 'Failed to delete product');
    }
  };

  const showMessage = (type, text) => {
    setMessage({ type, text });
    setTimeout(() => setMessage({ type: '', text: '' }), 3000);
  };

  const containerStyle = {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '2rem',
  };

  const headerStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '2rem',
  };

  const titleStyle = {
    fontSize: '2rem',
    fontWeight: 'bold',
    color: '#1e293b',
  };

  const addButtonStyle = {
    backgroundColor: '#3b82f6',
    color: 'white',
    border: 'none',
    padding: '0.75rem 1.5rem',
    borderRadius: '4px',
    cursor: 'pointer',
    fontWeight: '500',
    fontSize: '0.95rem',
    transition: 'background-color 0.3s',
  };

  const searchBarStyle = {
    marginBottom: '1.5rem',
  };

  const searchInputStyle = {
    width: '100%',
    maxWidth: '400px',
    padding: '0.75rem',
    border: '1px solid #cbd5e1',
    borderRadius: '4px',
    fontSize: '0.95rem',
    transition: 'border-color 0.3s',
  };

  const messageStyle = {
    padding: '1rem',
    borderRadius: '4px',
    marginBottom: '1.5rem',
    fontSize: '0.95rem',
    fontWeight: '500',
  };

  const messageSuccessStyle = {
    ...messageStyle,
    backgroundColor: '#dcfce7',
    color: '#166534',
    border: '1px solid #86efac',
  };

  const messageErrorStyle = {
    ...messageStyle,
    backgroundColor: '#fee2e2',
    color: '#991b1b',
    border: '1px solid #fca5a5',
  };

  const loadingStyle = {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '50vh',
    fontSize: '1.2rem',
    color: '#7f8c8d',
  };

  const emptyStateStyle = {
    textAlign: 'center',
    padding: '3rem',
    color: '#64748b',
    fontSize: '1rem',
  };

  const tableStyle = {
    width: '100%',
    borderCollapse: 'collapse',
    background: 'white',
    borderRadius: '8px',
    overflow: 'hidden',
    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.08)',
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
    transition: 'background-color 0.2s',
  };

  const tableCellStyle = {
    padding: '1rem',
    color: '#1e293b',
  };

  const badgeStyle = (isLowStock) => ({
    display: 'inline-block',
    padding: '0.25rem 0.75rem',
    borderRadius: '20px',
    fontSize: '0.85rem',
    fontWeight: '500',
    backgroundColor: isLowStock ? '#fee2e2' : '#dcfce7',
    color: isLowStock ? '#991b1b' : '#166534',
  });

  const actionButtonStyle = (isDelete) => ({
    padding: '0.4rem 0.8rem',
    margin: '0 0.25rem',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '0.85rem',
    fontWeight: '500',
    transition: 'background-color 0.3s',
    backgroundColor: isDelete ? '#ef4444' : '#3b82f6',
    color: 'white',
  });

  if (loading) {
    return (
      <div style={containerStyle}>
        <div style={loadingStyle}>Loading...</div>
      </div>
    );
  }

  return (
    <div style={containerStyle}>
      {/* Header */}
      <div style={headerStyle}>
        <h1 style={titleStyle}>Products</h1>
        <button
          style={addButtonStyle}
          onClick={handleAddProduct}
          onMouseEnter={(e) => {
            e.target.style.backgroundColor = '#2563eb';
          }}
          onMouseLeave={(e) => {
            e.target.style.backgroundColor = '#3b82f6';
          }}
        >
          + Add Product
        </button>
      </div>

      {/* Message */}
      {message.text && (
        <div style={message.type === 'success' ? messageSuccessStyle : messageErrorStyle}>
          {message.text}
        </div>
      )}

      {/* Search Bar */}
      <div style={searchBarStyle}>
        <input
          type="text"
          placeholder="Search by product name or SKU..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={searchInputStyle}
          onFocus={(e) => {
            e.target.style.borderColor = '#3b82f6';
          }}
          onBlur={(e) => {
            e.target.style.borderColor = '#cbd5e1';
          }}
        />
      </div>

      {/* Products Table or Empty State */}
      {filteredProducts.length === 0 && searchTerm === '' ? (
        <div style={emptyStateStyle}>
          <p style={{ fontSize: '1.1rem' }}>No products yet.</p>
          <p>Add your first product to get started!</p>
        </div>
      ) : filteredProducts.length === 0 ? (
        <div style={emptyStateStyle}>
          <p>No products match your search "{searchTerm}"</p>
        </div>
      ) : (
        <table style={tableStyle}>
          <thead style={tableHeaderStyle}>
            <tr>
              <th style={tableHeaderCellStyle}>Name</th>
              <th style={tableHeaderCellStyle}>SKU</th>
              <th style={tableHeaderCellStyle}>Quantity</th>
              <th style={tableHeaderCellStyle}>Selling Price</th>
              <th style={tableHeaderCellStyle}>Low Stock Threshold</th>
              <th style={tableHeaderCellStyle}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredProducts.map((product) => (
              <tr key={product.id} style={tableRowStyle}>
                <td style={tableCellStyle}>{product.name}</td>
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
                    {product.sku}
                  </span>
                </td>
                <td style={tableCellStyle}>
                  <span
                    style={badgeStyle(product.quantity <= product.lowStockThreshold)}
                  >
                    {product.quantity}
                  </span>
                </td>
                <td style={tableCellStyle}>
                  {product.sellingPrice ? `$${product.sellingPrice.toFixed(2)}` : '—'}
                </td>
                <td style={tableCellStyle}>{product.lowStockThreshold}</td>
                <td style={tableCellStyle}>
                  <button
                    style={actionButtonStyle(false)}
                    onClick={() => handleEditProduct(product)}
                    onMouseEnter={(e) => {
                      e.target.style.backgroundColor = '#2563eb';
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.backgroundColor = '#3b82f6';
                    }}
                  >
                    Edit
                  </button>
                  <button
                    style={actionButtonStyle(true)}
                    onClick={() => handleDeleteProduct(product.id, product.name)}
                    onMouseEnter={(e) => {
                      e.target.style.backgroundColor = '#dc2626';
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.backgroundColor = '#ef4444';
                    }}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {/* Product Modal */}
      <ProductModal
        isOpen={modalOpen}
        onClose={handleCloseModal}
        onSave={handleSaveProduct}
        product={editingProduct}
        loading={saving}
      />
    </div>
  );
};

export default Products;
