const express = require("express");

const UsuarioController = require("../controllers/usuario.controller");

const authMiddleware = require("../middleware/auth.middleware");

const router = express.Router();


// Ruta protegida con JWT
router.get("/", authMiddleware, UsuarioController.obtenerUsuarios);


// Otras rutas de usuarios
router.get("/:id", UsuarioController.obtenerUsuario);

router.post("/", UsuarioController.crearUsuario);

router.put("/:id", UsuarioController.actualizarUsuario);

router.delete("/:id", UsuarioController.eliminarUsuario);


module.exports = router;