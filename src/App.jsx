import { motion } from 'framer-motion';
import ServiceCard from './components/ServiceCard';
import TestimonialCarousel from './components/TestimonialCarousel';
import Navbar from './components/Navbar';
import ContactForm from './components/ContactForm';

/**
 * App: Componente principal.
 * Secciones organizadas con IDs para permitir la navegación suave (scroll)
 * y la correcta renderización de todos los componentes.
 */
function App() {
  return (
    <>
      <Navbar />

      <main style={{ minHeight: '100vh', backgroundColor: '#f3f4f6', padding: '32px' }}>

        <h1 style={{ fontSize: '1.875rem', fontWeight: 'bold', textAlign: 'center', marginBottom: '40px', color: '#111827' }}>
          Servicios Centro de Negocios
        </h1>

        {/* Sección de Servicios: Se mantiene la estructura que ya te funciona */}
        <div id="servicios" style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '24px', marginBottom: '40px' }}>
          <ServiceCard
            title="Acompañamiento Preventivo"
            description="Asesorías periódicas para prolongar la vida útil y productividad de tu negocio."
            image="https://placehold.co/300x200"
            serviceId="preventivo"
          />

          <ServiceCard
            title="Acompañamiento Correctivo"
            description="Resolvemos desafíos críticos que afecten la gestión de tu empresa."
            image="https://placehold.co/300x200"
            serviceId="correctivo"
          />
        </div>

        {/* Sección de Testimonios: Ahora el carrusel manejará sus propios efectos internos */}
        <div id="testimonios" style={{ marginBottom: '60px' }}>
          <TestimonialCarousel />
        </div>

        {/* Sección de Contacto: Sin el espaciador gigante de 80vh */}
        <ContactForm />

      </main>
    </>
  )
}

export default App;