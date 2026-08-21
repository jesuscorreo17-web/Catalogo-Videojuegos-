// db.js
// Este archivo se encarga de:
//   1) Abrir (o crear) el archivo de base de datos SQLite "videojuegos.db"
//   2) Definir la tabla "videojuegos" si todavía no existe
//   3) Exportar la conexión "db" para que las rutas puedan hacer consultas
//
// Se usa node:sqlite, el módulo de SQLite INTEGRADO en Node.js (desde la
// v22.5, sin flags desde la v22.13/23.4). No es un paquete de npm: viene
// dentro del propio Node, así que no necesita compilar nada con Visual
// Studio ni node-gyp. Su API (prepare/run/get/all) es prácticamente igual
// a la de better-sqlite3.

const { DatabaseSync } = require("node:sqlite");
const path = require("path");

// El archivo videojuegos.db se crea automáticamente en la raíz del backend
// la primera vez que se ejecuta el servidor.
const dbPath = path.join(__dirname, "videojuegos.db");
const db = new DatabaseSync(dbPath);

// --- DEFINICIÓN DE LA TABLA (entidad principal del proyecto) ---
// Esta es la línea clave que hay que mostrar si preguntan "¿dónde defines la tabla?"
db.exec(`
  CREATE TABLE IF NOT EXISTS videojuegos (
    id          INTEGER PRIMARY KEY AUTOINCREMENT,
    nombre      TEXT NOT NULL,
    genero      TEXT NOT NULL,
    plataforma  TEXT NOT NULL,
    anio        INTEGER NOT NULL,
    descripcion TEXT,
    imagen      TEXT,
    estado      TEXT NOT NULL DEFAULT 'pendiente'
                CHECK (estado IN ('pendiente', 'jugando', 'completado'))
  )
`);

module.exports = db;
