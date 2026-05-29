/** @type {import('tailwindcss').Config} */
export default {
  /**
   * El 'content' es fundamental.
   * Aquí le decimos a Tailwind dónde buscar nuestras clases CSS.
   * Básicamente, le indico que revise el archivo index.html y cualquier archivo
   * .js, .ts, .jsx o .tsx que esté dentro de la carpeta 'src'.
   * Sin esto, Tailwind no sabrá qué estilos aplicar en nuestro proyecto.
   */
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],

  /**
   * En 'theme' es donde se personalizan los valores por defecto de Tailwind.
   * 'extend' permite añadir colores, fuentes o tamaños propios sin borrar
   * los que ya vienen de serie.
  theme: {
    extend: {},
  },

  /**
   * 'plugins' nos sirve para instalar extensiones de terceros que añaden
   * funcionalidades extra a Tailwind (como formularios, tipografía, etc.).
   * De momento está vacío porque no hemos necesitado plugins adicionales.
   */
  plugins: [],
}