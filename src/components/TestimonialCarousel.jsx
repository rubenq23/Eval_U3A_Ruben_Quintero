import React, { useState } from 'react';

/**
 * TestimonialCarousel: Un componente para mostrar opiniones de clientes.
 * Es responsivo: se ve bien en celulares y computadores.
 * Es accesible: permite navegar entre testimonios mediante botones.
 */
const TestimonialCarousel = ({ testimonials }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  const prev = () => setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <div style={{ maxWidth: '600px', margin: '40px auto', textAlign: 'center', padding: '20px', background: '#fff', borderRadius: '12px', boxShadow: '0 10px 15px rgba(0,0,0,0.1)' }}>
      <h2 style={{ fontSize: '1.5rem', marginBottom: '20px' }}>Lo que dicen nuestros clientes</h2>

      <div style={{ padding: '20px', minHeight: '150px' }}>
        <p style={{ fontStyle: 'italic', fontSize: '1.1rem' }}>"{testimonials[currentIndex].text}"</p>
        <h4 style={{ marginTop: '15px', fontWeight: 'bold' }}>- {testimonials[currentIndex].name}</h4>
      </div>

      <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', marginTop: '20px' }}>
        <button onClick={prev} style={{ padding: '8px 16px', cursor: 'pointer' }}>Anterior</button>
        <button onClick={next} style={{ padding: '8px 16px', cursor: 'pointer' }}>Siguiente</button>
      </div>
    </div>
  );
};

export default TestimonialCarousel;