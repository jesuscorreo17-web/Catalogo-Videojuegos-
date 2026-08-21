// routes/videojuegos.routes.js
//
// Aquí viven las 5 operaciones sobre la entidad "videojuegos":
//   GET    /api/videojuegos       -> listar todos (con filtro opcional ?estado=)
//   GET    /api/videojuegos/:id   -> consultar uno
//   POST   /api/videojuegos       -> crear
//   PUT    /api/videojuegos/:id   -> actualizar
//   DELETE /api/videojuegos/:id   -> eliminar
//
// Cada bloque /** @swagger ... */ es lo que Swagger UI lee para dibujar
// la documentación interactiva en /api-docs.

const express = require("express");
const router = express.Router();
const db = require("../db");

const ESTADOS_VALIDOS = ["pendiente", "jugando", "completado"];

// --- Validación básica reutilizable ---
// Revisa que los campos obligatorios lleguen y tengan el tipo esperado.
// Si algo falla, devuelve un mensaje de error específico; si todo está bien, devuelve null.
function validarVideojuego(body, { parcial = false } = {}) {
  const { nombre, genero, plataforma, anio, estado } = body;

  if (!parcial || nombre !== undefined) {
    if (!nombre || typeof nombre !== "string" || nombre.trim() === "") {
      return "El campo 'nombre' es obligatorio y debe ser texto.";
    }
  }
  if (!parcial || genero !== undefined) {
    if (!genero || typeof genero !== "string" || genero.trim() === "") {
      return "El campo 'genero' es obligatorio y debe ser texto.";
    }
  }
  if (!parcial || plataforma !== undefined) {
    if (!plataforma || typeof plataforma !== "string" || plataforma.trim() === "") {
      return "El campo 'plataforma' es obligatorio y debe ser texto.";
    }
  }
  if (!parcial || anio !== undefined) {
    if (!Number.isInteger(anio) || anio < 1970 || anio > 2100) {
      return "El campo 'anio' es obligatorio y debe ser un número entero válido.";
    }
  }
  if (estado !== undefined && !ESTADOS_VALIDOS.includes(estado)) {
    return `El campo 'estado' debe ser uno de: ${ESTADOS_VALIDOS.join(", ")}.`;
  }
  return null;
}

/**
 * @swagger
 * components:
 *   schemas:
 *     Videojuego:
 *       type: object
 *       properties:
 *         id:
 *           type: integer
 *           readOnly: true
 *         nombre:
 *           type: string
 *         genero:
 *           type: string
 *         plataforma:
 *           type: string
 *         anio:
 *           type: integer
 *         descripcion:
 *           type: string
 *         imagen:
 *           type: string
 *         estado:
 *           type: string
 *           enum: [pendiente, jugando, completado]
 */

/**
 * @swagger
 * /api/videojuegos:
 *   get:
 *     summary: Lista todos los videojuegos (opcionalmente filtrados por estado)
 *     tags: [Videojuegos]
 *     parameters:
 *       - in: query
 *         name: estado
 *         schema:
 *           type: string
 *           enum: [pendiente, jugando, completado]
 *         required: false
 *     responses:
 *       200:
 *         description: Lista de videojuegos
 */
router.get("/", (req, res) => {
  const { estado } = req.query;

  try {
    let filas;
    if (estado) {
      if (!ESTADOS_VALIDOS.includes(estado)) {
        return res.status(400).json({
          error: `El filtro 'estado' debe ser uno de: ${ESTADOS_VALIDOS.join(", ")}.`,
        });
      }
      filas = db
        .prepare("SELECT * FROM videojuegos WHERE estado = ? ORDER BY id DESC")
        .all(estado);
    } else {
      filas = db.prepare("SELECT * FROM videojuegos ORDER BY id DESC").all();
    }
    res.status(200).json(filas);
  } catch (error) {
    res.status(500).json({ error: "Error interno al consultar los videojuegos." });
  }
});

/**
 * @swagger
 * /api/videojuegos/{id}:
 *   get:
 *     summary: Consulta un videojuego por id
 *     tags: [Videojuegos]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Videojuego encontrado
 *       404:
 *         description: No existe un videojuego con ese id
 */
router.get("/:id", (req, res) => {
  try {
    const juego = db.prepare("SELECT * FROM videojuegos WHERE id = ?").get(req.params.id);
    if (!juego) {
      return res.status(404).json({ error: "No se encontró el videojuego solicitado." });
    }
    res.status(200).json(juego);
  } catch (error) {
    res.status(500).json({ error: "Error interno al consultar el videojuego." });
  }
});

/**
 * @swagger
 * /api/videojuegos:
 *   post:
 *     summary: Registra un nuevo videojuego
 *     tags: [Videojuegos]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Videojuego'
 *     responses:
 *       201:
 *         description: Videojuego creado
 *       400:
 *         description: Datos inválidos
 */
router.post("/", (req, res) => {
  const error = validarVideojuego(req.body);
  if (error) {
    return res.status(400).json({ error });
  }

  const { nombre, genero, plataforma, anio, descripcion = "", imagen = "", estado = "pendiente" } = req.body;

  try {
    const resultado = db
      .prepare(
        `INSERT INTO videojuegos (nombre, genero, plataforma, anio, descripcion, imagen, estado)
         VALUES (?, ?, ?, ?, ?, ?, ?)`
      )
      .run(nombre.trim(), genero.trim(), plataforma.trim(), anio, descripcion, imagen, estado);

    const nuevoJuego = db
      .prepare("SELECT * FROM videojuegos WHERE id = ?")
      .get(resultado.lastInsertRowid);

    res.status(201).json(nuevoJuego);
  } catch (error) {
    res.status(500).json({ error: "Error interno al crear el videojuego." });
  }
});

/**
 * @swagger
 * /api/videojuegos/{id}:
 *   put:
 *     summary: Actualiza un videojuego existente
 *     tags: [Videojuegos]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Videojuego'
 *     responses:
 *       200:
 *         description: Videojuego actualizado
 *       400:
 *         description: Datos inválidos
 *       404:
 *         description: No existe un videojuego con ese id
 */
router.put("/:id", (req, res) => {
  const existente = db.prepare("SELECT * FROM videojuegos WHERE id = ?").get(req.params.id);
  if (!existente) {
    return res.status(404).json({ error: "No se encontró el videojuego a actualizar." });
  }

  const error = validarVideojuego(req.body, { parcial: true });
  if (error) {
    return res.status(400).json({ error });
  }

  const datosActualizados = {
    nombre: req.body.nombre?.trim() ?? existente.nombre,
    genero: req.body.genero?.trim() ?? existente.genero,
    plataforma: req.body.plataforma?.trim() ?? existente.plataforma,
    anio: req.body.anio ?? existente.anio,
    descripcion: req.body.descripcion ?? existente.descripcion,
    imagen: req.body.imagen ?? existente.imagen,
    estado: req.body.estado ?? existente.estado,
  };

  try {
    db.prepare(
      `UPDATE videojuegos
       SET nombre = ?, genero = ?, plataforma = ?, anio = ?, descripcion = ?, imagen = ?, estado = ?
       WHERE id = ?`
    ).run(
      datosActualizados.nombre,
      datosActualizados.genero,
      datosActualizados.plataforma,
      datosActualizados.anio,
      datosActualizados.descripcion,
      datosActualizados.imagen,
      datosActualizados.estado,
      req.params.id
    );

    const juegoActualizado = db.prepare("SELECT * FROM videojuegos WHERE id = ?").get(req.params.id);
    res.status(200).json(juegoActualizado);
  } catch (error) {
    res.status(500).json({ error: "Error interno al actualizar el videojuego." });
  }
});

/**
 * @swagger
 * /api/videojuegos/{id}:
 *   delete:
 *     summary: Elimina un videojuego
 *     tags: [Videojuegos]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Videojuego eliminado
 *       404:
 *         description: No existe un videojuego con ese id
 */
router.delete("/:id", (req, res) => {
  const existente = db.prepare("SELECT * FROM videojuegos WHERE id = ?").get(req.params.id);
  if (!existente) {
    return res.status(404).json({ error: "No se encontró el videojuego a eliminar." });
  }

  try {
    db.prepare("DELETE FROM videojuegos WHERE id = ?").run(req.params.id);
    res.status(200).json({ mensaje: "Videojuego eliminado correctamente.", id: Number(req.params.id) });
  } catch (error) {
    res.status(500).json({ error: "Error interno al eliminar el videojuego." });
  }
});

module.exports = router;
