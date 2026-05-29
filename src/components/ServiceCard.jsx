import React from 'react';
import { useNavigate } from 'react-router-dom';

/**
 * ServiceCard: Este componente muestra la información de un servicio.
 * Es reutilizable, por lo que podemos usarlo para mostrar tantos servicios como queramos
 * pasando los datos como 'props'.
 */
const ServiceCard = ({ title, description, image, serviceId }) => {
  const navigate = useNavigate();

  // Esta función maneja el clic en el botón.
  // Su objetivo es guardar qué servicio eligió el usuario y llevarlo al formulario.
  const handleContact = () => {
    // Usamos localStorage como un "puente" para que la página de contacto sepa qué servicio venía seleccionado.
    localStorage.setItem('selectedService', serviceId);

    // Saltamos a la ruta de contacto.
    navigate('/contacto');
  };

  return (
    // Aplicamos estilos en línea (CSS inline) para asegurar que el diseño se vea bien
    // independientemente de la configuración de Tailwind en el entorno de Docker.
    <div style={{
      maxWidth: '300px',
      border: '1px solid #ccc',
      borderRadius: '8px',
      padding: '16px',
      boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
      margin: '10px',
      textAlign: 'center',
      backgroundColor: 'white'
    }}>
      {/* La imagen es cargada desde una URL estable para evitar errores de conexión */}
      <img src="https://placehold.co/300x200" alt={title} style={{ width: '100%', borderRadius: '4px' }} />

      {/* Título y descripción recibidos desde el padre (App.jsx) */}
      <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', margin: '10px 0' }}>{title}</h3>
      <p style={{ color: '#555', fontSize: '14px', marginBottom: '15px' }}>{description}</p>

      {/* Botón de acción que activa la navegación al formulario */}
      <button
        style={{
          backgroundColor: '#2563eb',
          color: 'white',
          border: 'none',
          padding: '10px 20px',
          borderRadius: '5px',
          cursor: 'pointer'
        }}
        onClick={handleContact}
      >
        Contáctanos
      </button>
    </div>
  );
};

export default ServiceCard;