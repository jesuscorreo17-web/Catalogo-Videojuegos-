// src/context/VideojuegosContext.jsx
//
// Aquí vive el ESTADO GLOBAL de la aplicación (la lista de videojuegos,
// si está cargando, si hubo un error) y las funciones que los componentes
// usan para pedirle cosas a la API. Los componentes nunca llaman a
// videojuegosApi.js directamente: llaman a estas funciones a través del
// hook useVideojuegos().
//
// Flujo completo Frontend -> API REST -> Base de datos -> API REST -> Frontend:
//   1) Un componente llama, por ejemplo, crearJuego(datos)
//   2) crearJuego llama a crearVideojuego() en api/videojuegosApi.js (axios.post)
//   3) axios hace la petición HTTP al backend (Express)
//   4) Express valida y guarda en SQLite (db.js) y responde con JSON
//   5) axios recibe la respuesta y este Context actualiza "videojuegos"
//   6) React vuelve a renderizar la lista con el dato nuevo

import { createContext, useContext, useState, useEffect, useCallback } from "react";
import {
  getVideojuegos,
  crearVideojuego,
  actualizarVideojuego,
  eliminarVideojuego,
} from "../api/videojuegosApi";

const VideojuegosContext = createContext(null);

export function VideojuegosProvider({ children }) {
  const [videojuegos, setVideojuegos] = useState([]);
  const [filtroEstado, setFiltroEstado] = useState("");
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState(null);

  const cargarVideojuegos = useCallback(async (estado = filtroEstado) => {
    setCargando(true);
    setError(null);
    try {
      const datos = await getVideojuegos(estado || undefined);
      setVideojuegos(datos);
    } catch (err) {
      setError(
        "No se pudo conectar con el backend. Verifica que el servidor Express esté corriendo en el puerto 3000."
      );
    } finally {
      setCargando(false);
    }
  }, [filtroEstado]);

  // Al montar la app, se carga la lista inicial
  useEffect(() => {
    cargarVideojuegos();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filtroEstado]);

  async function crearJuego(datos) {
    const nuevo = await crearVideojuego(datos);
    setVideojuegos((prev) => [nuevo, ...prev]);
    return nuevo;
  }

  async function editarJuego(id, datos) {
    const actualizado = await actualizarVideojuego(id, datos);
    setVideojuegos((prev) => prev.map((j) => (j.id === id ? actualizado : j)));
    return actualizado;
  }

  async function borrarJuego(id) {
    await eliminarVideojuego(id);
    setVideojuegos((prev) => prev.filter((j) => j.id !== id));
  }

  const valor = {
    videojuegos,
    cargando,
    error,
    filtroEstado,
    setFiltroEstado,
    cargarVideojuegos,
    crearJuego,
    editarJuego,
    borrarJuego,
  };

  return (
    <VideojuegosContext.Provider value={valor}>
      {children}
    </VideojuegosContext.Provider>
  );
}

// Hook de acceso: los componentes hacen `const { videojuegos } = useVideojuegos()`
export function useVideojuegos() {
  const contexto = useContext(VideojuegosContext);
  if (!contexto) {
    throw new Error("useVideojuegos debe usarse dentro de un VideojuegosProvider");
  }
  return contexto;
}
