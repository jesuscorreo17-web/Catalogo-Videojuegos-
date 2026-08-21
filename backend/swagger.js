// swagger.js
// Configuración general de Swagger/OpenAPI.
// La documentación de cada endpoint (qué recibe, qué responde) NO está aquí:
// está en comentarios especiales (/** @swagger ... */) justo encima de cada
// ruta, dentro de routes/videojuegos.routes.js. swagger-jsdoc los recorre y
// arma el documento OpenAPI automáticamente.

const swaggerJsdoc = require("swagger-jsdoc");

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "API - Catálogo de Videojuegos",
      version: "1.0.0",
      description:
        "API REST para gestionar una colección de videojuegos (Actividad Unidad 3 - Ingeniería Web 2)",
    },
    servers: [
      {
        url: "http://localhost:3000",
        description: "Servidor local de desarrollo",
      },
    ],
  },
  // Carpeta(s) donde swagger-jsdoc va a buscar los comentarios @swagger
  apis: ["./routes/*.js"],
};

const swaggerSpec = swaggerJsdoc(options);

module.exports = swaggerSpec;
