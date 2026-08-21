// src/components/VideojuegoForm.jsx
//
// Un mismo formulario sirve para CREAR (juegoEditar = null) y para
// EDITAR (juegoEditar = objeto con datos). Al enviar, llama a
// crearJuego() o editarJuego() del Context, que a su vez llaman a
// videojuegosApi.js (POST o PUT).

import { useState, useEffect } from "react";
import { useVideojuegos } from "../context/VideojuegosContext";

const FORM_VACIO = {
  nombre: "",
  genero: "",
  plataforma: "",
  anio: "",
  descripcion: "",
  imagen: "",
  estado: "pendiente",
};

export default function VideojuegoForm({ juegoEditar, onTerminar }) {
  const { crearJuego, editarJuego } = useVideojuegos();
  const [form, setForm] = useState(FORM_VACIO);
  const [enviando, setEnviando] = useState(false);
  const [errorForm, setErrorForm] = useState(null);

  // Cuando cambia el juego a editar, precargamos sus datos en el formulario
  useEffect(() => {
    if (juegoEditar) {
      setForm({
        nombre: juegoEditar.nombre ?? "",
        genero: juegoEditar.genero ?? "",
        plataforma: juegoEditar.plataforma ?? "",
        anio: juegoEditar.anio ?? "",
        descripcion: juegoEditar.descripcion ?? "",
        imagen: juegoEditar.imagen ?? "",
        estado: juegoEditar.estado ?? "pendiente",
      });
    } else {
      setForm(FORM_VACIO);
    }
  }, [juegoEditar]);

  function manejarCambio(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function manejarEnvio(e) {
    e.preventDefault();
    setErrorForm(null);
    setEnviando(true);

    const datos = { ...form, anio: Number(form.anio) };

    try {
      if (juegoEditar) {
        await editarJuego(juegoEditar.id, datos);
      } else {
        await crearJuego(datos);
      }
      setForm(FORM_VACIO);
      onTerminar?.();
    } catch (err) {
      const mensaje = err.response?.data?.error || "Ocurrió un error al guardar el videojuego.";
      setErrorForm(mensaje);
    } finally {
      setEnviando(false);
    }
  }

  return (
    <form className="form-juego" onSubmit={manejarEnvio}>
      <h2>{juegoEditar ? "Editar videojuego" : "Agregar videojuego"}</h2>

      {errorForm && <p className="form-error">{errorForm}</p>}

      <div className="form-grid">
        <label>
          Nombre
          <input name="nombre" value={form.nombre} onChange={manejarCambio} required />
        </label>

        <label>
          Género
          <input name="genero" value={form.genero} onChange={manejarCambio} required />
        </label>

        <label>
          Plataforma
          <input name="plataforma" value={form.plataforma} onChange={manejarCambio} required />
        </label>

        <label>
          Año de lanzamiento
          <input
            type="number"
            name="anio"
            value={form.anio}
            onChange={manejarCambio}
            min="1970"
            max="2100"
            required
          />
        </label>

        <label>
          Estado
          <select name="estado" value={form.estado} onChange={manejarCambio}>
            <option value="pendiente">Pendiente</option>
            <option value="jugando">Jugando</option>
            <option value="completado">Completado</option>
          </select>
        </label>

        <label>
          Imagen (URL)
          <input name="imagen" value={form.imagen} onChange={manejarCambio} placeholder="https://..." />
        </label>
      </div>

      <label className="form-full">
        Descripción
        <textarea name="descripcion" value={form.descripcion} onChange={manejarCambio} rows={3} />
      </label>

      <div className="form-acciones">
        <button type="submit" className="btn-primario" disabled={enviando}>
          {enviando ? "Guardando..." : juegoEditar ? "Guardar cambios" : "Agregar a la colección"}
        </button>
        {juegoEditar && (
          <button type="button" className="btn-secundario" onClick={onTerminar}>
            Cancelar
          </button>
        )}
      </div>
    </form>
  );
}
