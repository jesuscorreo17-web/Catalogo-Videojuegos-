# Guía para sustentar el proyecto (GameShelf)

Preguntas típicas de tutor + dónde está la respuesta exacta en el código.

---

## 1. "¿Dónde defines la tabla / entidad?"

**Archivo:** `backend/db.js`, línea 24
Ahí está el `CREATE TABLE IF NOT EXISTS videojuegos (...)`. Se ejecuta una sola vez al levantar el servidor (`db.exec(...)`, ver arriba de la línea 24). Como se usa `node:sqlite`, no hay que crear la tabla a mano: si no existe, el propio código la crea la primera vez que corres `npm start`.

Campos: `id, nombre, genero, plataforma, anio, descripcion, imagen, estado`.
El campo `estado` tiene una restricción `CHECK` para que solo acepte `pendiente`, `jugando` o `completado` — eso es integridad de datos a nivel de base de datos, no solo en el backend.

## 2. "¿Cómo conectaste las rutas al servidor?"

**Archivo:** `backend/server.js`, línea 28:
```js
app.use("/api/videojuegos", videojuegosRoutes);
```
Esta línea le dice a Express: "todo lo que llegue a `/api/videojuegos/...` mándalo al router que está en `routes/videojuegos.routes.js`". Ese router es el que tiene el CRUD completo.

También en `server.js`:
- Línea 19-20: `cors()` y `express.json()` — el primero permite que el frontend (otro puerto, 5173) pueda llamar al backend (3000); el segundo permite leer `req.body` en JSON.
- Línea 23: monta Swagger UI en `/api-docs`.
- Línea 43: `app.listen(PORT, ...)` levanta el servidor.

## 3. "¿Dónde está cada endpoint del CRUD?"

Archivo: `backend/routes/videojuegos.routes.js`

| Operación | Línea | Código HTTP éxito | Código HTTP error |
|---|---|---|---|
| Listar (GET) | 95 | 200 | 500 |
| Consultar uno (GET /:id) | 136 | 200 | 404 |
| Crear (POST) | 166 | 201 | 400 (validación) / 500 |
| Actualizar (PUT /:id) | 218 | 200 | 400 / 404 |
| Eliminar (DELETE /:id) | 280 | 200 | 404 |

La función `validarVideojuego()` (arriba de la línea 95, justo después de los `require`) es la que revisa que `nombre`, `genero`, `plataforma` y `anio` vengan bien antes de guardar. Se reutiliza en POST y en PUT.

## 4. "¿Dónde consume el frontend la API? ¿En qué línea?"

**Archivo:** `frontend/src/api/videojuegosApi.js` — este es EL ÚNICO archivo del frontend que hace `axios.get/post/put/delete`. Ningún componente llama a axios directamente.

| Función | Línea | Verbo HTTP |
|---|---|---|
| `getVideojuegos()` | 14 | GET |
| `getVideojuego(id)` | 21 | GET |
| `crearVideojuego()` | 27 | POST |
| `actualizarVideojuego()` | 33 | PUT |
| `eliminarVideojuego()` | 39 | DELETE |

## 5. "¿Cómo llega ese dato hasta la pantalla?" (el flujo completo)

**Archivo:** `frontend/src/context/VideojuegosContext.jsx`

Este archivo tiene el **estado global** (Context API de React) y es el que llama a las funciones del punto 4:
- Línea 37: llama a `getVideojuegos()` cuando carga la app o cambia el filtro.
- Línea 55: llama a `crearVideojuego()` cuando se envía el formulario.
- Línea 61: llama a `actualizarVideojuego()` al editar.
- Línea 67: llama a `eliminarVideojuego()` al eliminar.

Flujo completo si te preguntan "explícame todo el recorrido de un dato":
1. El usuario llena el formulario en `VideojuegoForm.jsx` y da clic en "Guardar".
2. `VideojuegoForm.jsx` llama a `crearJuego()` del Context.
3. `crearJuego()` (Context, línea 55) llama a `crearVideojuego()` de `videojuegosApi.js` (línea 27).
4. `axios.post(...)` hace la petición HTTP real al backend.
5. Express recibe la petición en `routes/videojuegos.routes.js` línea 166, valida los datos, y guarda con `db.prepare(...).run(...)` en SQLite (`db.js`).
6. El backend responde con el registro creado en formato JSON.
7. `axios` recibe esa respuesta y el Context actualiza el arreglo `videojuegos` con `setVideojuegos(...)`.
8. React vuelve a renderizar `VideojuegoList.jsx`, que dibuja la nueva tarjeta.

## 6. "¿Por qué SQLite y no otra base de datos?"

Porque el enunciado la propone como referencia del curso, no necesita servidor aparte (es un solo archivo `videojuegos.db` que se crea solo), y para un proyecto de una sola entidad es más que suficiente.

Se usa `node:sqlite`, el **módulo de SQLite integrado en Node.js** (disponible desde la versión 22.5, sin flags desde la 22.13/23.4). No es una librería de npm que haya que instalar: viene dentro del propio Node. Esto evita el problema típico en Windows de tener que compilar código nativo con Visual Studio (`node-gyp`) — con `node:sqlite` no hace falta instalar nada de eso. Al arrancar el servidor puede salir una advertencia amarilla (`ExperimentalWarning: SQLite is an experimental feature`); es normal, no es un error, solo indica que el módulo todavía no está 100% marcado como estable en Node, pero funciona perfectamente.

## 7. "¿Cómo manejas errores y validaciones?"

- **Backend:** `validarVideojuego()` en `routes/videojuegos.routes.js` revisa tipos y campos obligatorios antes de tocar la base de datos → responde `400` si algo está mal. Cada ruta además tiene un `try/catch`: si algo falla inesperadamente en la base de datos, responde `500`. Si piden un id que no existe, responde `404` (líneas 139, 221, 283).
- **Frontend:** `VideojuegoForm.jsx` tiene un `try/catch` alrededor del guardado; si el backend devuelve un error, lo muestra en pantalla (`errorForm`). `VideojuegosContext.jsx` también captura errores de conexión (por ejemplo si el backend no está corriendo) y los muestra en `VideojuegoList.jsx`.

## 8. "¿Dónde está la documentación Swagger?"

- Configuración general: `backend/swagger.js`.
- Documentación de cada endpoint: comentarios `/** @swagger ... */` justo encima de cada ruta en `routes/videojuegos.routes.js`.
- Se ve en vivo en: `http://localhost:3000/api-docs` (con el backend corriendo).

## 9. "¿Por qué usaste Context API y no useState en cada componente?"

Porque varios componentes necesitan la misma información (la lista de juegos, si está cargando, si hay error) y varias acciones (crear, editar, borrar). Con Context API ese estado vive en un solo lugar (`VideojuegosContext.jsx`) y cualquier componente lo lee con `useVideojuegos()`, sin tener que pasar props manualmente de componente en componente ("prop drilling"). Es la misma idea que usaste en ShopPanel.

---

**Tip para la exposición:** antes de sustentar, corre el proyecto localmente (backend con `npm start`, frontend con `npm run dev`), abre `http://localhost:3000/api-docs` y prueba un par de endpoints ahí en vivo — es la prueba más contundente de que la API funciona.
