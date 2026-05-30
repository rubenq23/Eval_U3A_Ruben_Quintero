// components/Navbar.jsx
export default function Navbar() {
  const scrollTo = (id) => {
    document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav style={{ padding: '20px', display: 'flex', gap: '20px', backgroundColor: '#fff', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
      <button onClick={() => scrollTo('servicios')}>Servicios</button>
      <button onClick={() => scrollTo('testimonios')}>Testimonios</button>
      <button onClick={() => scrollTo('contacto')} style={{ fontWeight: 'bold' }}>Contacto</button>
    </nav>
  );
}