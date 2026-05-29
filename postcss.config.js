/**
 * Este archivo configura PostCSS, que es la herramienta que procesa los estilos CSS.
 * Toma las reglas de Tailwind y las convierte en CSS estándar que cualquier navegador puede entender.
 */
export default {
  plugins: {
    /**
     * PostCSS utiliza el plugin de Tailwind CSS.
     * Estamos usando '@tailwindcss/postcss' específicamente para asegurar que
     * el procesamiento sea compatible con las versiones más modernas de la herramienta.
     */
    '@tailwindcss/postcss': {},

    /**
     * el autoprefixer añade automáticamente los prefijos necesarios (como -webkit- o -moz-)
     * a nuestro CSS para que nuestra página se vea bien en navegadores antiguos
     * o diferentes, sin que nosotros tengamos que escribirlos manualmente.
     */
    autoprefixer: {},
  },
}