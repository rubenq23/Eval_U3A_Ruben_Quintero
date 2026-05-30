import { useState } from 'react';
// Importamos la librería de animaciones para darle un toque profesional y fluido al componente.
import { motion } from 'framer-motion';

/**
 * ContactForm: Este componente gestiona el formulario de contacto.
 * Incluye validación simple, feedback visual del estado de envío y
 * animaciones de entrada para mejorar la experiencia del usuario.
 */
export default function ContactForm() {
  const [status, setStatus] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('Enviando...');
    // Simulamos la lógica de conexión a la API.
    // En el futuro, aquí iría tu llamada fetch real hacia el backend.
    setTimeout(() => setStatus('¡Mensaje enviado con éxito!'), 1500);
  };

  return (
    /* Usamos 'motion.section' en lugar de 'section' para aplicar animaciones.
       - initial: Define cómo empieza el formulario (invisible y un poco desplazado abajo).
       - whileInView: Define cómo se ve cuando el usuario llega a esta parte de la página (animación de entrada).
       - viewport: Asegura que la animación ocurra una sola vez al hacer scroll.
       - transition: Controla la duración de la animación para que sea suave y fluida.
    */
    <motion.section
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      id="contacto"
      style={{ padding: '40px' }}
    >
      <h2>Contáctanos</h2>

      {/* Formulario con diseño flexible para adaptarse a cualquier pantalla */}
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px', maxWidth: '400px' }}>
        <input type="text" placeholder="Tu nombre" required />
        <input type="email" placeholder="Tu correo" required />
        <textarea placeholder="¿En qué podemos ayudarte?" required></textarea>

        {/* El botón se deshabilita automáticamente mientras se procesa el mensaje para evitar envíos dobles */}
        <button type="submit" disabled={status === 'Enviando...'}>
          Enviar
        </button>
      </form>

      {/* Mensaje dinámico que informa al usuario sobre el estado de su envío */}
      {status && <p>{status}</p>}
    </motion.section>
  );
}