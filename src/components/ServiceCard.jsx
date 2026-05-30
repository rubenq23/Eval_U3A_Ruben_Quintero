import React from 'react';
import { useNavigate } from 'react-router-dom';
// Importamos 'motion' para añadir animaciones fluidas al interactuar con el componente.
import { motion } from 'framer-motion';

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
    /* Usamos 'motion.div' para envolver toda la tarjeta.
       - whileHover: Define que la tarjeta debe escalar un 5% (scale: 1.05) al pasar el mouse.
       - transition: Define una duración de 0.3s para que el efecto se sienta natural.
       - overflow: 'hidden' es clave aquí para evitar que la imagen se vea cortada o distorsionada al crecer.
    */
    <motion.div
      whileHover={{ scale: 1.05 }}
      transition={{ duration: 0.3 }}
      style={{
        maxWidth: '300px',
        border: '1px solid #ddd',
        borderRadius: '8px',
        padding: '20px',
        boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
        margin: '10px',
        textAlign: 'center',
        backgroundColor: 'white',
        overflow: 'hidden'
      }}
    >
      {/* La imagen es cargada desde una URL estable para evitar errores de conexión */}
      <img src={image} alt={title} style={{ width: '100%', borderRadius: '4px' }} />

      {/* Título y descripción recibidos desde el padre (App.jsx) */}
      <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', margin: '10px 0' }}>{title}</h3>
      <p style={{ color: '#555', fontSize: '14px', marginBottom: '15px' }}>{description}</p>

      {/* Botón de acción con efecto 'motion'.
          - whileHover: Cambia el color de fondo y el texto al pasar el mouse, dando feedback visual inmediato.
      */}
      <motion.button
        whileHover={{ backgroundColor: '#1e40af', color: '#fff' }}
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
      </motion.button>
    </motion.div>
  );
};

export default ServiceCard;