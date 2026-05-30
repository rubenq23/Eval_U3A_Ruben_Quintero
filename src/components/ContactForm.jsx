import { useState } from 'react';
// Importamos la librería de animaciones para darle un toque profesional y fluido al componente.
import { motion } from 'framer-motion';

/**
 * ContactForm: Este componente gestiona el formulario de contacto.
 * Incluye validación simple, feedback visual del estado de envío y
 * animaciones de entrada para mejorar la experiencia del usuario.
 */
export default function ContactForm() {
  // 'formData' almacena los valores de los inputs, incluyendo el campo trampa (honeypot).
  const [formData, setFormData] = useState({ name: '', email: '', message: '', honeypot: '' });
  const [status, setStatus] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();

    /* VALIDACIÓN DE SEGURIDAD (ANTI-BOTS):
       - Honeypot: Es un campo oculto mediante CSS. Los humanos no lo ven, pero los bots
         de spam suelen completar todos los campos del formulario. Si este campo tiene valor,
         sabemos inmediatamente que no es un usuario real.
    */
    if (formData.honeypot !== '') {
      console.warn("Bot detectado: Intento de spam bloqueado.");
      return;
    }

    // Validación básica antes de enviar al servidor (lado del cliente).
    if (!formData.name || !formData.email.includes('@') || !formData.message) {
      setStatus('Por favor, completa los campos correctamente.');
      return;
    }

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

        {/* CAMPO HONEYPOT (OCULTO):
           Si un bot completa este input, el handleSubmit lo detectará y rechazará el envío.
        */}
        <input
          type="text"
          name="honeypot"
          style={{ display: 'none' }}
          onChange={(e) => setFormData({...formData, honeypot: e.target.value})}
        />

        <input
          type="text"
          placeholder="Tu nombre"
          required
          onChange={(e) => setFormData({...formData, name: e.target.value})}
        />
        <input
          type="email"
          placeholder="Tu correo"
          required
          onChange={(e) => setFormData({...formData, email: e.target.value})}
        />
        <textarea
          placeholder="¿En qué podemos ayudarte?"
          required
          onChange={(e) => setFormData({...formData, message: e.target.value})}
        ></textarea>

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