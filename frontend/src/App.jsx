// src/App.jsx
// Ensambla el layout general y maneja UN solo estado local: cuál videojuego
// se está editando actualmente (null = ninguno = modo "crear").
// Todo lo demás (la lista, el guardado, el borrado) vive en VideojuegosContext.

import { useState } from "react";
import { VideojuegosProvider } from "./context/VideojuegosContext";
import Navbar from "./components/Navbar";
import FiltroEstado from "./components/FiltroEstado";
import VideojuegoForm from "./components/VideojuegoForm";
import VideojuegoList from "./components/VideojuegoList";
import "./App.css";

function AppContenido() {
  const [juegoEditar, setJuegoEditar] = useState(null);

  return (
    <>
      <Navbar />
      <main className="contenedor">
        <VideojuegoForm juegoEditar={juegoEditar} onTerminar={() => setJuegoEditar(null)} />

        <section className="seccion-lista">
          <div className="seccion-lista-encabezado">
            <h2>Mi colección</h2>
            <FiltroEstado />
          </div>
          <VideojuegoList onEditar={setJuegoEditar} />
        </section>
      </main>
    </>
  );
}

export default function App() {
  return (
    <VideojuegosProvider>
      <AppContenido />
    </VideojuegosProvider>
  );
}
