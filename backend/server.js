// server.js
// Punto de entrada del backend.
//   1) Crea la app de Express
//   2) Activa CORS (para que el frontend en otro puerto pueda consumir la API)
//   3) Monta Swagger UI en /api-docs
//   4) Monta las rutas de la entidad "videojuegos" bajo el prefijo /api/videojuegos
//   5) Levanta el servidor en el puerto 3000

const express = require("express");
const cors = require("cors");
const swaggerUi = require("swagger-ui-express");

const swaggerSpec = require("./swagger");
const videojuegosRoutes = require("./routes/videojuegos.routes");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Documentación interactiva: http://localhost:3000/api-docs
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// --- ESTA ES LA LÍNEA DONDE SE "CONECTA" LA ENTIDAD AL SERVIDOR ---
// Todo lo que llegue a /api/videojuegos se delega al router definido
// en routes/videojuegos.routes.js
app.use("/api/videojuegos", videojuegosRoutes);

// Ruta raíz de cortesía, útil para comprobar rápido que el servidor está vivo
app.get("/", (req, res) => {
  res.json({
    mensaje: "API Catálogo de Videojuegos funcionando.",
    documentacion: "/api-docs",
  });
});

// Manejo de rutas no encontradas (error 404 genérico)
app.use((req, res) => {
  res.status(404).json({ error: "Ruta no encontrada." });
});

app.listen(PORT, () => {
  console.log(`Servidor backend corriendo en http://localhost:${PORT}`);
  console.log(`Documentación Swagger en http://localhost:${PORT}/api-docs`);
});
