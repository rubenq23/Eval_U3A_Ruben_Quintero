import React, { useState, useEffect } from 'react';

/**
 * TestimonialCarousel: Ahora es un componente "autónomo".
 * En lugar de recibir los datos desde fuera, él mismo se conecta a una API
 * para obtener los testimonios, haciendo que sea muy fácil de administrar.
 * Es responsivo y accesible para el usuario.
 */
const TestimonialCarousel = () => {
  // 'testimonials' guardará los datos que traigamos de la API.
  const [testimonials, setTestimonials] = useState([]);

  // Usamos 'useState' para recordar cuál es el testimonio que estamos mostrando.
  const [currentIndex, setCurrentIndex] = useState(0);

  // 'loading' nos ayuda a mostrar un mensaje mientras la información llega desde el servidor.
  const [loading, setLoading] = useState(true);

  // Usamos useEffect para realizar la petición a la API justo cuando el componente se monta.
  useEffect(() => {
    // Aquí es donde simulamos la conexión con tu CMS o API externa.
    // Esto es lo que permite que el equipo de contenido gestione los datos desde Postman.
    fetch('https://api.tu-cms.com/testimonios')
      .then(res => res.json())
      .then(data => {
        setTestimonials(data);
        setLoading(false); // Cuando llegan los datos, quitamos el estado de carga.
      })
      .catch(err => console.error("Error cargando testimonios desde el CMS:", err));
  }, []);

  // Si aún no terminan de llegar los datos, mostramos esto al usuario para que sepa que la app está trabajando.
  if (loading) return <p style={{ textAlign: 'center' }}>Cargando testimonios...</p>;

  // Si la API respondió pero no hay datos, no mostramos nada para no dejar huecos vacíos.
  if (testimonials.length === 0) return null;

  // 'next' pasa al siguiente testimonio.
  // Usamos el operador residuo (%) para que, si llegamos al final, volvamos automáticamente al principio.
  const next = () => setCurrentIndex((prev) => (prev + 1) % testimonials.length);

  // 'prev' retrocede al testimonio anterior.
  // Sumamos la longitud antes de aplicar el residuo para evitar números negativos.
  const prev = () => setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    // Contenedor principal: Usamos 'margin: auto' para que siempre esté centrado.
    // El 'boxShadow' le da ese toque de profundidad para que parezca una "tarjeta" flotante.
    <div style={{ maxWidth: '600px', margin: '40px auto', textAlign: 'center', padding: '20px', background: '#fff', borderRadius: '12px', boxShadow: '0 10px 15px rgba(0,0,0,0.1)' }}>
      <h2 style={{ fontSize: '1.5rem', marginBottom: '20px' }}>Lo que dicen nuestros clientes</h2>

      {/* Aquí mostramos dinámicamente el texto y el autor basados en el estado actual (currentIndex)
          Ahora los datos vienen directamente desde nuestro CMS/API.
      */}
      <div style={{ padding: '20px', minHeight: '150px' }}>
        <p style={{ fontStyle: 'italic', fontSize: '1.1rem' }}>"{testimonials[currentIndex].text}"</p>
        <h4 style={{ marginTop: '15px', fontWeight: 'bold' }}>- {testimonials[currentIndex].name}</h4>
      </div>

      {/* Botones de navegación: al hacer clic, cambian el estado y React se encarga de actualizar la vista */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', marginTop: '20px' }}>
        <button onClick={prev} style={{ padding: '8px 16px', cursor: 'pointer' }}>Anterior</button>
        <button onClick={next} style={{ padding: '8px 16px', cursor: 'pointer' }}>Siguiente</button>
      </div>
    </div>
  );
};

export default TestimonialCarousel;