import React, { useState, useEffect } from 'react';

const ProductModal = ({ isOpen, onClose, onSave, product, loading = false }) => {
  const [formData, setFormData] = useState({
    name: '',
    sku: '',
    description: '',
    quantity: 0,
    costPrice: '',
    sellingPrice: '',
    lowStockThreshold: '',
  });

  // Pre-fill form when product changes (edit mode)
  useEffect(() => {
    if (product) {
      setFormData({
        name: product.name || '',
        sku: product.sku || '',
        description: product.description || '',
        quantity: product.quantity || 0,
        costPrice: product.costPrice || '',
        sellingPrice: product.sellingPrice || '',
        lowStockThreshold: product.lowStockThreshold || '',
      });
    } else {
      // Reset form for create mode
      setFormData({
        name: '',
        sku: '',
        description: '',
        quantity: 0,
        costPrice: '',
        sellingPrice: '',
        lowStockThreshold: '',
      });
    }
  }, [product, isOpen]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]:
        name === 'quantity' || name === 'lowStockThreshold'
          ? value === ''
            ? ''
            : parseInt(value, 10)
          : name === 'costPrice' || name === 'sellingPrice'
          ? value === ''
            ? ''
            : parseFloat(value)
          : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  if (!isOpen) return null;

  const isEditMode = !!product;

  const overlayStyle = {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1000,
  };

  const modalStyle = {
    background: 'white',
    borderRadius: '8px',
    boxShadow: '0 10px 25px rgba(0, 0, 0, 0.2)',
    maxWidth: '500px',
    width: '100%',
    maxHeight: '90vh',
    overflowY: 'auto',
    margin: '1rem',
  };

  const headerStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '1.5rem',
    borderBottom: '1px solid #e2e8f0',
  };

  const titleStyle = {
    fontSize: '1.25rem',
    fontWeight: 'bold',
    color: '#1e293b',
    margin: 0,
  };

  const closeButtonStyle = {
    background: 'none',
    border: 'none',
    fontSize: '1.75rem',
    cursor: 'pointer',
    color: '#64748b',
    padding: 0,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  };

  const contentStyle = {
    padding: '1.5rem',
  };

  const formGroupStyle = {
    marginBottom: '1.5rem',
  };

  const labelStyle = {
    display: 'block',
    marginBottom: '0.5rem',
    fontWeight: '500',
    color: '#1e293b',
    fontSize: '0.95rem',
  };

  const requiredStyle = {
    color: '#ef4444',
  };

  const inputStyle = {
    width: '100%',
    padding: '0.75rem',
    border: '1px solid #cbd5e1',
    borderRadius: '4px',
    fontSize: '1rem',
    transition: 'border-color 0.3s',
    fontFamily: 'inherit',
  };

  const inputDisabledStyle = {
    ...inputStyle,
    backgroundColor: '#f1f5f9',
    cursor: 'not-allowed',
    color: '#64748b',
  };

  const textareaStyle = {
    ...inputStyle,
    minHeight: '100px',
    resize: 'vertical',
  };

  const formRowStyle = {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '1rem',
  };

  const footerStyle = {
    display: 'flex',
    gap: '1rem',
    justifyContent: 'flex-end',
    padding: '1.5rem',
    borderTop: '1px solid #e2e8f0',
    backgroundColor: '#f8fafc',
  };

  const cancelButtonStyle = {
    padding: '0.75rem 1.5rem',
    backgroundColor: '#e2e8f0',
    color: '#1e293b',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontWeight: '500',
    fontSize: '0.95rem',
    transition: 'background-color 0.3s',
  };

  const saveButtonStyle = {
    padding: '0.75rem 1.5rem',
    backgroundColor: '#3b82f6',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontWeight: '500',
    fontSize: '0.95rem',
    transition: 'background-color 0.3s',
    disabled: loading ? '#93c5fd' : '#3b82f6',
  };

  return (
    <div style={overlayStyle} onClick={handleOverlayClick}>
      <div style={modalStyle}>
        {/* Header */}
        <div style={headerStyle}>
          <h2 style={titleStyle}>{isEditMode ? 'Edit Product' : 'Add Product'}</h2>
          <button style={closeButtonStyle} onClick={onClose}>
            ✕
          </button>
        </div>

        {/* Content */}
        <div style={contentStyle}>
          <form onSubmit={handleSubmit}>
            {/* Name */}
            <div style={formGroupStyle}>
              <label htmlFor="name" style={labelStyle}>
                Name <span style={requiredStyle}>*</span>
              </label>
              <input
                id="name"
                name="name"
                type="text"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter product name"
                required
                style={inputStyle}
                onFocus={(e) => {
                  e.target.style.borderColor = '#3b82f6';
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = '#cbd5e1';
                }}
              />
            </div>

            {/* SKU */}
            <div style={formGroupStyle}>
              <label htmlFor="sku" style={labelStyle}>
                SKU <span style={requiredStyle}>*</span>
              </label>
              <input
                id="sku"
                name="sku"
                type="text"
                value={formData.sku}
                onChange={handleChange}
                placeholder="Enter product SKU"
                required
                disabled={isEditMode}
                style={isEditMode ? inputDisabledStyle : inputStyle}
                onFocus={(e) => {
                  if (!isEditMode) {
                    e.target.style.borderColor = '#3b82f6';
                  }
                }}
                onBlur={(e) => {
                  if (!isEditMode) {
                    e.target.style.borderColor = '#cbd5e1';
                  }
                }}
              />
            </div>

            {/* Description */}
            <div style={formGroupStyle}>
              <label htmlFor="description" style={labelStyle}>
                Description
              </label>
              <textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Enter product description"
                style={textareaStyle}
                onFocus={(e) => {
                  e.target.style.borderColor = '#3b82f6';
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = '#cbd5e1';
                }}
              />
            </div>

            {/* Quantity and Low Stock Threshold */}
            <div style={formRowStyle}>
              <div style={formGroupStyle}>
                <label htmlFor="quantity" style={labelStyle}>
                  Quantity <span style={requiredStyle}>*</span>
                </label>
                <input
                  id="quantity"
                  name="quantity"
                  type="number"
                  value={formData.quantity}
                  onChange={handleChange}
                  placeholder="0"
                  min="0"
                  required
                  style={inputStyle}
                  onFocus={(e) => {
                    e.target.style.borderColor = '#3b82f6';
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = '#cbd5e1';
                  }}
                />
              </div>

              <div style={formGroupStyle}>
                <label htmlFor="lowStockThreshold" style={labelStyle}>
                  Low Stock Threshold
                </label>
                <input
                  id="lowStockThreshold"
                  name="lowStockThreshold"
                  type="number"
                  value={formData.lowStockThreshold}
                  onChange={handleChange}
                  placeholder="Default: 5"
                  min="0"
                  style={inputStyle}
                  onFocus={(e) => {
                    e.target.style.borderColor = '#3b82f6';
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = '#cbd5e1';
                  }}
                />
              </div>
            </div>

            {/* Cost Price and Selling Price */}
            <div style={formRowStyle}>
              <div style={formGroupStyle}>
                <label htmlFor="costPrice" style={labelStyle}>
                  Cost Price
                </label>
                <input
                  id="costPrice"
                  name="costPrice"
                  type="number"
                  value={formData.costPrice}
                  onChange={handleChange}
                  placeholder="0.00"
                  min="0"
                  step="0.01"
                  style={inputStyle}
                  onFocus={(e) => {
                    e.target.style.borderColor = '#3b82f6';
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = '#cbd5e1';
                  }}
                />
              </div>

              <div style={formGroupStyle}>
                <label htmlFor="sellingPrice" style={labelStyle}>
                  Selling Price
                </label>
                <input
                  id="sellingPrice"
                  name="sellingPrice"
                  type="number"
                  value={formData.sellingPrice}
                  onChange={handleChange}
                  placeholder="0.00"
                  min="0"
                  step="0.01"
                  style={inputStyle}
                  onFocus={(e) => {
                    e.target.style.borderColor = '#3b82f6';
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = '#cbd5e1';
                  }}
                />
              </div>
            </div>

            {/* Footer */}
            <div style={footerStyle}>
              <button
                type="button"
                style={cancelButtonStyle}
                onClick={onClose}
                onMouseEnter={(e) => {
                  e.target.style.backgroundColor = '#cbd5e1';
                }}
                onMouseLeave={(e) => {
                  e.target.style.backgroundColor = '#e2e8f0';
                }}
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={loading}
                style={{
                  ...saveButtonStyle,
                  backgroundColor: loading ? '#93c5fd' : '#3b82f6',
                  cursor: loading ? 'not-allowed' : 'pointer',
                }}
                onMouseEnter={(e) => {
                  if (!loading) {
                    e.target.style.backgroundColor = '#2563eb';
                  }
                }}
                onMouseLeave={(e) => {
                  if (!loading) {
                    e.target.style.backgroundColor = '#3b82f6';
                  }
                }}
              >
                {loading ? 'Saving...' : isEditMode ? 'Update' : 'Add'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ProductModal;
