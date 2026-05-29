import ServiceCard from './components/ServiceCard';

function App() {
  return (
    <main className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-3xl font-bold text-center mb-10 text-gray-900">Servicios Centro de Negocios</h1>

      <div className="flex flex-wrap justify-center gap-6">
        <ServiceCard
          title="Acompañamiento Preventivo"
          description="Asesorías periódicas para prolongar la vida útil y productividad de tu negocio."
          image="https://via.placeholder.com/300x200"
          serviceId="preventivo"
        />
        <ServiceCard
          title="Acompañamiento Correctivo"
          description="Resolvemos desafíos críticos que afecten la gestión de tu empresa."
          image="https://via.placeholder.com/300x200"
          serviceId="correctivo"
        />
      </div>
    </main>
  )
}

export default App;