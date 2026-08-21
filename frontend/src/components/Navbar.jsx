// src/components/Navbar.jsx
// Encabezado simple con el nombre del catálogo.

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar-brand">
        <span className="navbar-tab" aria-hidden="true"></span>
        <h1>
          GAME<span className="navbar-accent">SHELF</span>
        </h1>
      </div>
      <p className="navbar-subtitle">Catálogo de videojuegos · Unidad 3 · Ingeniería Web 2</p>
    </header>
  );
}
