
const express = require("express");
const router = express.Router();

const UsuarioController = require("../controllers/usuario.controller");
const authMiddleware = require("../middleware/auth.middleware");

// Registro público
router.post("/", UsuarioController.crearUsuario);

// Todas las rutas siguientes requieren iniciar sesión
router.use(authMiddleware);

// Comprobar que el usuario acceda solamente a su propia cuenta
function verificarPropietario(req, res, next) {
    if (String(req.usuario.id) !== String(req.params.id)) {
        return res.status(403).json({
            mensaje: "No tienes permiso para acceder a esta cuenta"
        });
    }

    next();
}

// Consulta del propio perfil
router.get("/:id", verificarPropietario, UsuarioController.obtenerUsuario);

// Actualización del propio perfil
router.put("/:id", verificarPropietario, UsuarioController.actualizarUsuario);

// Eliminación de la propia cuenta
router.delete("/:id", verificarPropietario, UsuarioController.eliminarUsuario);

// No exponer la lista completa de usuarios
router.get("/", (req, res) => {
    return res.status(403).json({
        mensaje: "No tienes permiso para consultar todos los usuarios"
    });
});

module.exports = router;
