// src/components/FiltroEstado.jsx
// Botones para filtrar la lista por estado. Al hacer clic, cambia
// "filtroEstado" en el Context, lo que dispara de nuevo cargarVideojuegos()
// (ver el useEffect en VideojuegosContext.jsx).

import { useVideojuegos } from "../context/VideojuegosContext";

const OPCIONES = [
  { valor: "", etiqueta: "Todos" },
  { valor: "pendiente", etiqueta: "Pendiente" },
  { valor: "jugando", etiqueta: "Jugando" },
  { valor: "completado", etiqueta: "Completado" },
];

export default function FiltroEstado() {
  const { filtroEstado, setFiltroEstado } = useVideojuegos();

  return (
    <div className="filtro-estado" role="group" aria-label="Filtrar por estado">
      {OPCIONES.map((op) => (
        <button
          key={op.valor}
          type="button"
          className={`filtro-btn ${filtroEstado === op.valor ? "activo" : ""}`}
          onClick={() => setFiltroEstado(op.valor)}
        >
          {op.etiqueta}
        </button>
      ))}
    </div>
  );
}
