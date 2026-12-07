const express = require("express");
const ActividadController = require("../controllers/actividad.controller");

const router = express.Router();


router.get("/", ActividadController.obtenerActividades);

router.get("/:id", ActividadController.obtenerActividad);

router.post("/", ActividadController.crearActividad);

router.put("/:id", ActividadController.actualizarActividad);

router.delete("/:id", ActividadController.eliminarActividad);


module.exports = router;