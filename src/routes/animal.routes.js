const express = require("express");
const AnimalController = require("../controllers/animal.controller");

const router = express.Router();


router.get("/", AnimalController.obtenerAnimales);

router.get("/:id", AnimalController.obtenerAnimal);

router.post("/", AnimalController.crearAnimal);

router.put("/:id", AnimalController.actualizarAnimal);

router.delete("/:id", AnimalController.eliminarAnimal);


module.exports = router;