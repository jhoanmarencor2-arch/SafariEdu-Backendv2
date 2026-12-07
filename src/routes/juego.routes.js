const express = require("express");

const JuegoController = require("../controllers/juego.controller");

const authMiddleware = require("../middleware/auth.middleware");

const router = express.Router();

router.get("/", authMiddleware, JuegoController.obtenerJuegos);

router.get("/:id", authMiddleware, JuegoController.obtenerJuego);

router.post("/", authMiddleware, JuegoController.crearJuego);

router.put("/:id", authMiddleware, JuegoController.actualizarJuego);

router.delete("/:id", authMiddleware, JuegoController.eliminarJuego);

module.exports = router;