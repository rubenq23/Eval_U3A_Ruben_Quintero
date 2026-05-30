import { useState } from 'react';

export default function ContactForm() {
  const [status, setStatus] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('Enviando...');
    // Aquí iría tu lógica de fetch a la API
    setTimeout(() => setStatus('¡Mensaje enviado con éxito!'), 1500);
  };

  return (
    <section id="contacto" style={{ padding: '40px' }}>
      <h2>Contáctanos</h2>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px', maxWidth: '400px' }}>
        <input type="text" placeholder="Tu nombre" required />
        <input type="email" placeholder="Tu correo" required />
        <textarea placeholder="¿En qué podemos ayudarte?" required></textarea>
        <button type="submit" disabled={status === 'Enviando...'}>Enviar</button>
      </form>
      {status && <p>{status}</p>}
    </section>
  );
}