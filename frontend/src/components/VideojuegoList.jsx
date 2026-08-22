// src/components/VideojuegoList.jsx
// Se encarga solo de RENDERIZAR: toma "videojuegos", "cargando" y "error"
// del Context y decide qué mostrar (spinner, error, vacío o el grid de tarjetas).

import { useVideojuegos } from "../context/VideojuegosContext";
import VideojuegoCard from "./VideojuegoCard";

export default function VideojuegoList({ onEditar }) {
  const { videojuegos, cargando, error } = useVideojuegos();

  if (cargando) {
    return <p className="estado-lista">Cargando colección...</p>;
  }

  if (error) {
    return <p className="estado-lista estado-lista-error">{error}</p>;
  }

  if (videojuegos.length === 0) {
    return <p className="estado-lista">Todavía no hay videojuegos registrados con ese filtro.</p>;
  }

  return (
    <div className="grid-juegos">
      {videojuegos.map((juego) => (
        <VideojuegoCard key={juego.id} juego={juego} onEditar={onEditar} />
      ))}
    </div>
  );
}
