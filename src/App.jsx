import ServiceCard from './components/ServiceCard';

/**
 * App: Es el componente principal de nuestra aplicación.
 * Aquí es donde se dibuja la pantalla principal donde se listan los servicios.
 * Este archivo sirve como la página de inicio o el "dashboard" principal.
 */
function App() {
  return (
    // 'main' es el contenedor de toda nuestra página.
    // Los estilos aquí ayudan a que la página ocupe toda la pantalla y tenga un fondo suave.
    <main style={{ minHeight: '100vh', backgroundColor: '#f3f4f6', padding: '32px' }}>

      {/* Título principal de la sección */}
      <h1 style={{ fontSize: '1.875rem', fontWeight: 'bold', textAlign: 'center', marginBottom: '40px', color: '#111827' }}>
        Servicios Centro de Negocios
      </h1>

      {/* Este 'div' actúa como un contenedor flexible.
        Lo configure para que, si las tarjetas no caben una al lado de la otra,
        se acomoden automáticamente hacia abajo (flex-wrap).
      */}
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '24px' }}>

        {/* Aquí usamos nuestro componente 'ServiceCard'.
          Se le pasam los datos (props) para que sepa qué título y descripción poner.
          La imagen se maneja internamente dentro del componente ServiceCard.
        */}
        <ServiceCard
          title="Acompañamiento Preventivo"
          description="Asesorías periódicas para prolongar la vida útil y productividad de tu negocio."
          image="https://placehold.co/300x200"
          serviceId="preventivo"
        />

        {/* Segunda instancia del componente para el otro servicio */}
        <ServiceCard
          title="Acompañamiento Correctivo"
          description="Resolvemos desafíos críticos que afecten la gestión de tu empresa."
          image="https://placehold.co/300x200"
          serviceId="correctivo"
        />
      </div>
    </main>
  )
}

export default App;