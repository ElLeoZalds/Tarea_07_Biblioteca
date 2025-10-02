//Rutas es el acceso a los recursos
//Verbos: GET = Obtener, PUT = Actualizar, POST = crear, DELETE = eliminar
const express = require("express");
const router = express.Router(); //Enrutador

//Acceso = Crear, Listar, Eliminar, etc
const libroController = require("../controllers/libroController");

//Definiendo las rutas
router.post("/", libroController.crearLibros);

router.get("/", libroController.obtenerLibros);

router.get("/:id", libroController.obtenerLibrosPorId);

router.put("/:id", libroController.actualizarLibro);

router.delete("/:id", libroController.eliminarLibro);

module.exports = router;