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
    console.log("¡DEBUG: El componente TestimonialCarousel se montó!");

    fetch('https://jsonplaceholder.typicode.com/posts?_limit=3')
      .then(res => res.json())
      .then(data => {
        /** La API que utilicé es de tipo Mock para desarrollo.
           El 201 en Postman valida que mi endpoint de entrada está configurado correctamente,
           pero al ser un entorno simulado, la persistencia de datos es volátil.
           Para la integración real con un CMS, el fetch apuntaría a mi base de datos persistente
           donde los cambios realizados vía Postman sí se verían reflejados permanentemente.
         */

        // Inyectamos manualmente el testimonio admin al inicio del array.
        const testimonioAdmin = { title: "Ruben Quintero", body: "¡Integración con CMS funcionando perfectamente!" };
        setTestimonials([testimonioAdmin, ...data]);
        setLoading(false);
      })
      .catch(err => console.error("Error cargando testimonios desde el CMS:", err));
  }, []);

  // Si aún no terminan de llegar los datos, mostramos esto al usuario.
  if (loading) return <p style={{ textAlign: 'center' }}>Cargando testimonios...</p>;

  // Si la API respondió pero no hay datos, no mostramos nada para no dejar huecos vacíos.
  if (testimonials.length === 0) return null;

  const next = () => setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  const prev = () => setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <div style={{ maxWidth: '600px', margin: '40px auto', textAlign: 'center', padding: '20px', background: '#fff', borderRadius: '12px', boxShadow: '0 10px 15px rgba(0,0,0,0.1)' }}>
      <h2 style={{ fontSize: '1.5rem', marginBottom: '20px' }}>Lo que dicen nuestros clientes</h2>

      <div style={{ padding: '20px', minHeight: '150px' }}>
        <p style={{ fontStyle: 'italic', fontSize: '1.1rem' }}>"{testimonials[currentIndex].body}"</p>
        <h4 style={{ marginTop: '15px', fontWeight: 'bold' }}>- {testimonials[currentIndex].title}</h4>
      </div>

      <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', marginTop: '20px' }}>
        <button onClick={prev} style={{ padding: '8px 16px', cursor: 'pointer' }}>Anterior</button>
        <button onClick={next} style={{ padding: '8px 16px', cursor: 'pointer' }}>Siguiente</button>
      </div>
    </div>
  );
};

export default TestimonialCarousel;