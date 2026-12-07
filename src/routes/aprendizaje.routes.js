const express = require("express");

const AprendizajeController = require("../controllers/aprendizaje.controller");

const authMiddleware = require("../middleware/auth.middleware");

const router = express.Router();

router.get("/", authMiddleware, AprendizajeController.obtenerAprendizajes);

router.get("/:id", authMiddleware, AprendizajeController.obtenerAprendizaje);

router.post("/", authMiddleware, AprendizajeController.crearAprendizaje);

router.put("/:id", authMiddleware, AprendizajeController.actualizarAprendizaje);

router.delete("/:id", authMiddleware, AprendizajeController.eliminarAprendizaje);

module.exports = router;