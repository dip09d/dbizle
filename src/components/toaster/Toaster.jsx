'use client'
import React from 'react';

const Toaster = ({ type = true, message = '', onClose }) => {
  const wrapperStyle = {
    position: 'fixed',
    top: '20px',
    left: '50%',
    transform: 'translateX(-50%)',
    backgroundColor: '#ffffff',
    borderRadius: '12px',
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
    padding: '10px 16px',
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    zIndex: 1000,
    animation: 'slideIn 0.3s ease-out',
    color: '#333',
    fontSize: '14px',
    maxWidth: '90%',
    zIndex: '9999'
  };

  const iconStyle = {
    width: '20px',
    height: '20px',
    borderRadius: '50%',
    backgroundColor: type ? '#22C55E' : '#F87171',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '14px',
    color: 'white',
    flexShrink: 0,
  };

  const closeStyle = {
    marginLeft: 'auto',
    cursor: 'pointer',
    fontSize: '20px',
    color: '#999',
    border: 'none',
    background: 'transparent',
  };

  const icon = type ? '✓' : '✕';

  return (
    <>
      <style>
        {`
          @keyframes slideIn {
            from { opacity: 0; transform: translate(-50%, -10px); }
            to { opacity: 1; transform: translate(-50%, 0); }
          }
        `}
      </style>
      <div style={wrapperStyle}>
        <span style={iconStyle}>{icon}</span>
        <span>{message}</span>
        <button style={closeStyle} onClick={onClose}>×</button>
      </div>
    </>
  );
};

export default Toaster;
