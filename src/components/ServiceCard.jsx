import React from 'react';

const ServiceCard = ({ title, description, image, serviceId }) => {
  return (
    <div style={{
      maxWidth: '300px',
      border: '1px solid #ccc',
      borderRadius: '8px',
      padding: '16px',
      boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
      margin: '10px',
      textAlign: 'center'
    }}>
      <img src={image} alt={title} style={{ width: '100%', borderRadius: '4px' }} />
      <h3>{title}</h3>
      <p style={{ color: '#555', fontSize: '14px' }}>{description}</p>
      <button
        style={{
          backgroundColor: '#2563eb',
          color: 'white',
          border: 'none',
          padding: '10px 20px',
          borderRadius: '5px',
          cursor: 'pointer'
        }}
        onClick={() => alert(`Contactando por: ${serviceId}`)}
      >
        Contáctanos
      </button>
    </div>
  );
};

export default ServiceCard;