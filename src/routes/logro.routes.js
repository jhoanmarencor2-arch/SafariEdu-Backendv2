const express = require("express");

const LogroController = require("../controllers/logro.controller");

const authMiddleware = require("../middleware/auth.middleware");

const router = express.Router();

router.get("/", authMiddleware, LogroController.obtenerLogros);

router.get("/:id", authMiddleware, LogroController.obtenerLogro);

router.post("/", authMiddleware, LogroController.crearLogro);

router.put("/:id", authMiddleware, LogroController.actualizarLogro);

router.delete("/:id", authMiddleware, LogroController.eliminarLogro);

module.exports = router;