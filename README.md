# GameShelf — Catálogo de Videojuegos

Actividad entregable – Unidad 3 (Ingeniería Web 2, NRC 45-73004)
Aplicación web full-stack para gestionar una colección personal de videojuegos.

Caso de estudio seleccionado: **5. Catálogo y colección de videojuegos** (ver anexo de casos de estudio de la Unidad 3).

## Flujo del proyecto

```
Frontend (React) -> API REST (Express) -> Base de datos (SQLite) -> API REST -> Frontend
```

## Tecnologías

| Capa       | Tecnología                                              |
|------------|-----------------------------------------------------------|
| Backend    | Node.js, Express                                           |
| Base de datos | SQLite (a través del módulo integrado `node:sqlite`, requiere Node.js 22.5+) |
| Documentación API | Swagger / OpenAPI (`swagger-jsdoc` + `swagger-ui-express`) |
| Frontend   | React + Vite, Context API, Axios                            |

## Estructura del repositorio

```
videojuegos-app/
├── backend/
│   ├── server.js                     # Punto de entrada del servidor Express
│   ├── db.js                         # Conexión SQLite + definición de la tabla
│   ├── swagger.js                    # Configuración de Swagger/OpenAPI
│   └── routes/
│       └── videojuegos.routes.js     # Rutas CRUD + validaciones + docs Swagger
└── frontend/
    └── src/
        ├── api/videojuegosApi.js         # Único lugar donde se consume la API (axios)
        ├── context/VideojuegosContext.jsx # Estado global (Context API)
        ├── components/                    # Navbar, filtro, formulario, tarjetas, lista
        └── App.jsx                        # Ensambla el layout
```

## Cómo ejecutarlo

### 1. Backend

```bash
cd backend
npm install
npm start
```

El servidor queda en `http://localhost:3000`.
La base de datos SQLite (`videojuegos.db`) se crea automáticamente la primera vez que se levanta el servidor.

Documentación interactiva de la API (Swagger UI): **http://localhost:3000/api-docs**

### 2. Frontend

En otra terminal (el backend debe seguir corriendo):

```bash
cd frontend
npm install
npm run dev
```

La app queda en `http://localhost:5173`.

> Importante: primero se levanta el backend y después el frontend. Si el frontend carga antes de que el backend esté corriendo, la lista mostrará un mensaje de error de conexión (manejado en `VideojuegosContext.jsx`).

### Notas para Windows / PowerShell

- PowerShell no acepta `&&` para encadenar comandos (eso es de bash/cmd). Ejecuta cada comando en su propia línea, o sepáralos con `;`.
- Si al hacer `npm install` en el backend ves un error relacionado con `node-gyp` o "Visual Studio": no debería pasar con esta versión del proyecto, porque la base de datos usa el módulo `node:sqlite` que viene integrado en Node.js (no requiere compilar nada). Si de todas formas aparece, borra la carpeta `node_modules` y el archivo `package-lock.json` del backend y vuelve a correr `npm install`.
- Es normal ver una advertencia amarilla `ExperimentalWarning: SQLite is an experimental feature` al iniciar el backend. No es un error, el servidor sigue funcionando con normalidad.

## Entidad principal: `videojuegos`

| Campo       | Tipo    | Notas                                          |
|-------------|---------|-------------------------------------------------|
| id          | INTEGER | Autoincremental, llave primaria                 |
| nombre      | TEXT    | Obligatorio                                     |
| genero      | TEXT    | Obligatorio                                     |
| plataforma  | TEXT    | Obligatorio                                     |
| anio        | INTEGER | Obligatorio                                     |
| descripcion | TEXT    | Opcional                                        |
| imagen      | TEXT    | URL de la portada, opcional                     |
| estado      | TEXT    | `pendiente` \| `jugando` \| `completado`        |

## Endpoints

| Método | Ruta                              | Descripción                          |
|--------|------------------------------------|---------------------------------------|
| GET    | `/api/videojuegos`                 | Lista todos (filtro opcional `?estado=`) |
| GET    | `/api/videojuegos/:id`             | Consulta uno por id                    |
| POST   | `/api/videojuegos`                 | Crea un videojuego                     |
| PUT    | `/api/videojuegos/:id`             | Actualiza un videojuego                |
| DELETE | `/api/videojuegos/:id`             | Elimina un videojuego                  |

## Uso de inteligencia artificial

Este proyecto fue desarrollado con apoyo de Claude (Anthropic) como asistente de IA, siguiendo la política de la actividad. El estudiante es responsable del código presentado y de explicar las decisiones técnicas tomadas.
