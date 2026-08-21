// src/api/videojuegosApi.js
//
// ESTE ES EL ARCHIVO QUE HAY QUE MOSTRAR CUANDO PREGUNTEN
// "¿DÓNDE CONSUMES LA API?" -> aquí, y solo aquí, el frontend habla con el
// backend (http://localhost:3000/api/videojuegos). Ningún componente hace
// fetch/axios directo: todos llaman a estas funciones. Así, si el día de
// mañana cambia la URL del backend, solo se edita en un lugar.

import axios from "axios";

const BASE_URL = "http://localhost:3000/api/videojuegos";

// GET /api/videojuegos  (con filtro opcional ?estado=)
export async function getVideojuegos(estado) {
  const params = estado ? { estado } : {};
  const respuesta = await axios.get(BASE_URL, { params });
  return respuesta.data;
}

// GET /api/videojuegos/:id
export async function getVideojuego(id) {
  const respuesta = await axios.get(`${BASE_URL}/${id}`);
  return respuesta.data;
}

// POST /api/videojuegos
export async function crearVideojuego(datos) {
  const respuesta = await axios.post(BASE_URL, datos);
  return respuesta.data;
}

// PUT /api/videojuegos/:id
export async function actualizarVideojuego(id, datos) {
  const respuesta = await axios.put(`${BASE_URL}/${id}`, datos);
  return respuesta.data;
}

// DELETE /api/videojuegos/:id
export async function eliminarVideojuego(id) {
  const respuesta = await axios.delete(`${BASE_URL}/${id}`);
  return respuesta.data;
}
