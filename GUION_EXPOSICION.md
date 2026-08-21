# Guion para la sustentación — GameShelf (Catálogo de Videojuegos)

Cómo usar este documento: arma tu PowerPoint siguiendo estas diapositivas (una diapositiva = un bloque de abajo). En cada bloque tienes 3 partes:
- **Qué poner en la diapositiva** → texto/imágenes, poco texto, solo lo esencial.
- **Qué mostrar en VS Code** → archivo y línea exacta para tener abiertos con anticipación (te recomiendo abrir esas pestañas ANTES de empezar a exponer, para no perder tiempo buscando).
- **Qué decir** → guion en primera persona, en tu tono, para practicar en voz alta. No lo memorices palabra por palabra, apréndete la idea y dilo con tus palabras.

Al final de cada bloque van las preguntas más probables de esa parte, con la respuesta corta.

---

## Diapositiva 1 — Portada

**Poner:** Nombre del proyecto ("GameShelf – Catálogo de Videojuegos"), tu nombre, NRC, curso (Ingeniería Web 2), tutora (Zaida Patricia Ojeda), fecha.

**Decir:**
"Buenas, mi proyecto es un catálogo de videojuegos: una aplicación web donde se puede registrar, consultar, actualizar y eliminar los videojuegos de una colección personal, con un backend en Node.js, base de datos SQLite y un frontend en React."

---

## Diapositiva 2 — Caso seleccionado y por qué

**Poner:** Copia textual del enunciado del caso 5 (o resumido): "gestionar una colección personal... registrar cada videojuego con nombre, género, plataforma, año, descripción e imagen... campo de estado (pendiente/jugando/completado) para validaciones y filtros."

**Decir:**
"Elegí el caso 5 del anexo, el catálogo de videojuegos, porque es una sola entidad bien definida, lo que me permitió enfocarme en hacer bien el CRUD completo, las validaciones y la documentación, en vez de complicarme con relaciones entre varias tablas."

**Posible pregunta:** *"¿Por qué no elegiste uno con relaciones entre entidades?"*
**Respuesta:** "Porque el enunciado no lo exige — el caso de videojuegos es de una sola entidad por diseño — y preferí garantizar calidad y profundidad en el CRUD, las validaciones y la documentación Swagger antes que abarcar relaciones que no pedía el caso."

---

## Diapositiva 3 — Arquitectura general

**Poner:** Diagrama simple de 3 cajas: **React (frontend, puerto 5173) → API REST Express (backend, puerto 3000) → SQLite (archivo videojuegos.db)**, con flechas de ida (petición) y vuelta (respuesta JSON).

**Decir:**
"La arquitectura es la típica de tres capas: el frontend en React corre en el puerto 5173 y nunca toca la base de datos directamente. Todo pasa por peticiones HTTP a la API REST hecha en Express, que corre en el puerto 3000, y esa API es la única que habla con la base de datos SQLite."

**Posible pregunta:** *"¿Por qué separar frontend y backend en vez de todo junto?"*
**Respuesta:** "Porque así cada uno se puede desarrollar, probar y hasta desplegar por separado, y el backend se puede reutilizar con cualquier otro cliente, no solo con esta interfaz."

---

## Diapositiva 4 — Modelo de datos (entidad "videojuegos")

**Poner:** Tabla con los campos: id, nombre, genero, plataforma, anio, descripcion, imagen, estado (con los 3 valores posibles).

**Mostrar en VS Code:** `backend/db.js`, línea 24 (bloque `CREATE TABLE`).

**Decir:**
"La entidad principal es 'videojuegos'. Acá en `db.js` está la definición de la tabla con `CREATE TABLE IF NOT EXISTS`. El campo `estado` tiene una restricción `CHECK` para que solo acepte pendiente, jugando o completado — esa validación queda a nivel de base de datos, no solo en el formulario."

**Posible pregunta:** *"¿Dónde se crea físicamente esta tabla, hay que ejecutar un script aparte?"*
**Respuesta:** "No, se crea sola. Como uso `CREATE TABLE IF NOT EXISTS`, la primera vez que corro `npm start` el propio código revisa si la tabla existe y si no, la crea. El archivo `videojuegos.db` aparece automáticamente en la carpeta backend."

---

## Diapositiva 5 — Backend: tecnologías y organización

**Poner:** Lista corta: Node.js + Express (servidor y rutas) · node:sqlite (base de datos, integrada en Node, sin instalar nada aparte) · Swagger/OpenAPI (documentación) · cors (para que el frontend consuma la API desde otro puerto).

**Mostrar en VS Code:** estructura de carpetas del backend (`server.js`, `db.js`, `swagger.js`, `routes/videojuegos.routes.js`).

**Decir:**
"El backend tiene cuatro archivos principales: `server.js` que es el punto de entrada, `db.js` que conecta con la base de datos, `swagger.js` que configura la documentación, y la carpeta `routes` con las rutas del CRUD. Uso `node:sqlite`, que es el módulo de SQLite integrado directamente en Node.js desde la versión 22.5, así que no dependo de librerías externas que necesiten compilar código nativo."

**Posible pregunta:** *"¿Qué es Express y para qué sirve exactamente?"*
**Respuesta:** "Es un framework para Node.js que simplifica crear un servidor HTTP: define rutas, lee el cuerpo de las peticiones, maneja middlewares como CORS, sin tener que escribir todo eso a mano con el módulo `http` nativo de Node."

---

## Diapositiva 6 — Backend: endpoints del CRUD

**Poner:** Tabla con método, ruta, y qué hace:
| Método | Ruta | Acción |
|---|---|---|
| GET | /api/videojuegos | Listar (con filtro ?estado=) |
| GET | /api/videojuegos/:id | Consultar uno |
| POST | /api/videojuegos | Crear |
| PUT | /api/videojuegos/:id | Actualizar |
| DELETE | /api/videojuegos/:id | Eliminar |

**Mostrar en VS Code:** `backend/routes/videojuegos.routes.js` — línea 95 (GET), 136 (GET/:id), 166 (POST), 218 (PUT), 280 (DELETE). También `backend/server.js` línea 28, donde se monta el router: `app.use("/api/videojuegos", videojuegosRoutes)`.

**Decir:**
"Los cinco endpoints están en `videojuegos.routes.js`. Y en `server.js`, en esta línea, es donde le digo a Express que todo lo que llegue a `/api/videojuegos` se lo mande a este router. Cada endpoint responde con el código HTTP correcto: 200 si todo sale bien, 201 cuando se crea algo nuevo, 400 si los datos no son válidos, 404 si no existe el id, y 500 si hay un error interno."

**Posible pregunta:** *"¿Qué diferencia hay entre PUT y POST?"*
**Respuesta:** "POST crea un recurso nuevo — no se sabe el id de antemano, lo genera la base de datos. PUT actualiza un recurso que ya existe, y sí requiere el id en la URL."

**Posible pregunta:** *"¿Cómo defines el filtro por estado en el GET?"*
**Respuesta:** "Con un query parameter, `?estado=jugando`. En la línea 95 de las rutas reviso si `req.query.estado` viene, y si viene hago la consulta con `WHERE estado = ?`; si no viene, traigo todos."

---

## Diapositiva 7 — Backend: validaciones y manejo de errores

**Poner:** Diagrama chico o lista: "nombre, género, plataforma y año son obligatorios" → "estado debe ser uno de los 3 valores permitidos" → "si falla algo, responde 400 con el mensaje específico".

**Mostrar en VS Code:** `backend/routes/videojuegos.routes.js`, línea 22, función `validarVideojuego()`.

**Decir:**
"Antes de guardar cualquier dato, esta función revisa que los campos obligatorios vengan y con el tipo correcto. Se usa tanto en el POST como en el PUT, con un parámetro `parcial` para que en la edición no exija todos los campos si solo se está cambiando el estado, por ejemplo. Si algo falla, devuelvo un 400 con un mensaje explicando exactamente qué está mal."

**Posible pregunta:** *"¿Qué pasa si mandan un año como texto en vez de número?"*
**Respuesta:** "La validación revisa con `Number.isInteger()`, así que si no es un número entero válido responde 400 con el mensaje 'El campo anio es obligatorio y debe ser un número entero válido', y no llega a tocar la base de datos."

---

## Diapositiva 8 — Documentación Swagger

**Poner:** Captura de pantalla de `http://localhost:3000/api-docs` con la lista de endpoints.

**Mostrar en vivo (si hay internet/proyector):** entra a `http://localhost:3000/api-docs` con el backend corriendo y prueba un GET en vivo dando clic en "Try it out".

**Mostrar en VS Code:** `backend/swagger.js` (configuración general) y los comentarios `/** @swagger ... */` encima de cada ruta en `videojuegos.routes.js`.

**Decir:**
"Toda la API está documentada con Swagger/OpenAPI. La configuración general está en `swagger.js`, y la documentación de cada endpoint específico — qué recibe, qué responde — está en estos comentarios especiales justo encima de cada ruta. Swagger los lee automáticamente y arma esta interfaz interactiva donde se puede probar la API sin necesidad de Postman."

**Posible pregunta:** *"¿Swagger genera esto solo o tú lo escribiste a mano?"*
**Respuesta:** "Yo escribo los comentarios `@swagger` con la estructura de cada endpoint (parámetros, respuestas posibles), y la librería `swagger-jsdoc` los lee y arma automáticamente el documento OpenAPI que después `swagger-ui-express` muestra como esta interfaz visual."

---

## Diapositiva 9 — Frontend: arquitectura de componentes

**Poner:** Diagrama de árbol: App → VideojuegosProvider (Context) → Navbar / FiltroEstado / VideojuegoForm / VideojuegoList → VideojuegoCard.

**Mostrar en VS Code:**
- `frontend/src/api/videojuegosApi.js` línea 11 (BASE_URL) y líneas 14, 21, 27, 33, 39 (cada función que llama a la API).
- `frontend/src/context/VideojuegosContext.jsx` líneas 33-67 (Context API: estado global y funciones que usan la API).

**Decir:**
"En el frontend separé responsabilidades en dos capas. `videojuegosApi.js` es el único archivo que habla con el backend usando axios — ningún componente hace peticiones directas. Y `VideojuegosContext.jsx` usa el Context API de React para guardar el estado global, la lista de videojuegos, y exponer funciones como `crearJuego`, `editarJuego` y `borrarJuego` que cualquier componente puede usar sin necesidad de pasarse props de un componente a otro."

**Posible pregunta:** *"¿Por qué Context API y no simplemente useState en App.jsx?"*
**Respuesta:** "Porque varios componentes distintos —el formulario, la lista, las tarjetas— necesitan leer y modificar la misma información. Con Context evito el 'prop drilling', es decir, pasar props manualmente componente por componente, y cualquiera puede acceder al estado con el hook `useVideojuegos()`."

**Posible pregunta:** *"¿Dónde exactamente se llama a axios.post cuando creas un videojuego?"*
**Respuesta:** "En `videojuegosApi.js`, línea 27, función `crearVideojuego`. Esa función la llama el Context en la línea 55, y al Context lo llama el formulario cuando se envía."

---

## Diapositiva 10 — Demo en vivo

**Poner:** Solo un título "Demo en vivo" — esta diapositiva es para minimizar PowerPoint y mostrar la app real corriendo.

**Antes de exponer:** ten el backend y el frontend ya corriendo (`npm start` en backend, `npm run dev` en frontend) para no perder tiempo.

**Qué hacer en la demo (en este orden):**
1. Mostrar la colección vacía o con un par de juegos.
2. Crear un videojuego nuevo desde el formulario (que se vea el estado "pendiente" por defecto).
3. Cambiar su estado a "jugando" con "Editar".
4. Filtrar por estado para mostrar que el filtro sí funciona.
5. Eliminarlo y mostrar que desaparece de la lista.
6. (Opcional) Mostrar un error a propósito: intenta crear un juego sin nombre y muestra que el formulario avisa el error.

**Decir mientras haces cada paso:** ve narrando qué endpoint se está llamando ("esto dispara un POST a `/api/videojuegos`...", "esto es un PUT porque estoy editando uno que ya existe...").

---

## Diapositiva 11 — Conclusiones

**Poner:** 3-4 bullets: qué aprendiste (separar frontend/backend, diseñar una API REST, documentar con Swagger, manejar estado global con Context API), y qué le agregarías a futuro (autenticación de usuario, subir imágenes en vez de solo URL, ordenar/paginar la colección).

**Decir:**
"Con este proyecto reforcé cómo se conecta un frontend con un backend propio a través de una API REST, cómo se valida y documenta esa API, y cómo manejar estado compartido en React con Context API. A futuro le agregaría autenticación para que cada usuario tenga su propia colección, y subida real de imágenes en vez de solo pegar una URL."

---

## Preguntas comodín (pueden salir en cualquier momento)

**"¿Por qué SQLite y no MongoDB/MySQL/PostgreSQL?"**
→ "SQLite no necesita instalar ni configurar un servidor de base de datos aparte, es un solo archivo, y para una sola entidad como esta es más que suficiente. Uso el módulo `node:sqlite`, integrado en Node.js, así que ni siquiera hay que instalar una librería externa."

**"¿Cómo pruebas que la API funciona sin el frontend?"**
→ "Con Swagger UI en `/api-docs`, o con Postman/curl directamente contra `http://localhost:3000/api/videojuegos`."

**"¿Qué pasa si el backend no está corriendo cuando abres el frontend?"**
→ "El Context API (`VideojuegosContext.jsx`) captura el error de conexión con un try/catch y muestra un mensaje en pantalla en vez de que la app se rompa — está en la línea del catch dentro de `cargarVideojuegos()`."

**"¿El proyecto quedó subido a GitHub?"**
→ (Aquí respondes según lo que ya subiste tú — recuerda subir el repo con el README antes de la sustentación.)

**"¿Usaste inteligencia artificial para este proyecto?"**
→ Sé honesto si te preguntan directamente; lo importante es que entiendas y puedas explicar cada parte del código, que es justo para lo que es este documento.
