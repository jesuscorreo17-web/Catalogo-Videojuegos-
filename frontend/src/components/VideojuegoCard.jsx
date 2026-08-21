// src/components/VideojuegoCard.jsx
// Tarjeta tipo "cartucho" que muestra un videojuego.
// El botón "Eliminar" llama a borrarJuego() del Context (DELETE en la API).
// El botón "Editar" avisa al padre (App.jsx) cuál juego se va a editar.

import { useVideojuegos } from "../context/VideojuegosContext";

const ETIQUETA_ESTADO = {
  pendiente: "Pendiente",
  jugando: "Jugando",
  completado: "Completado",
};

export default function VideojuegoCard({ juego, onEditar }) {
  const { borrarJuego } = useVideojuegos();

  async function manejarEliminar() {
    const confirmado = window.confirm(`¿Eliminar "${juego.nombre}" de la colección?`);
    if (!confirmado) return;
    await borrarJuego(juego.id);
  }

  return (
    <article className={`cartucho estado-${juego.estado}`}>
      <div className="cartucho-tab">{ETIQUETA_ESTADO[juego.estado]}</div>

      <div className="cartucho-portada">
        {juego.imagen ? (
          <img src={juego.imagen} alt={`Portada de ${juego.nombre}`} loading="lazy" />
        ) : (
          <div className="cartucho-portada-vacia" aria-hidden="true">
            {juego.nombre.slice(0, 1).toUpperCase()}
          </div>
        )}
      </div>

      <div className="cartucho-info">
        <h3>{juego.nombre}</h3>
        <p className="cartucho-meta">
          {juego.genero} · {juego.plataforma} · {juego.anio}
        </p>
        {juego.descripcion && <p className="cartucho-desc">{juego.descripcion}</p>}
      </div>

      <div className="cartucho-acciones">
        <button type="button" className="btn-secundario" onClick={() => onEditar(juego)}>
          Editar
        </button>
        <button type="button" className="btn-peligro" onClick={manejarEliminar}>
          Eliminar
        </button>
      </div>
    </article>
  );
}
