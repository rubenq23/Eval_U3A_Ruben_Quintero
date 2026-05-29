import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom' // Importamos BrowserRouter para manejar la navegación entre páginas
import './index.css'
import App from './App.jsx'

/**
 * Punto de entrada principal de la aplicación.
 * * Aquí es donde "montamos" nuestra aplicación React en el navegador.
 * 'createRoot' es la forma moderna de decirle a React dónde debe dibujar todo el contenido.
 */
createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* Envolvemos toda la aplicación en 'BrowserRouter'.
      Esto es le da a la aplicación la capacidad de cambiar de pantalla
      (por ejemplo, pasar del inicio al formulario de contacto) sin tener que recargar
      toda la página en el navegador.
    */}
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)