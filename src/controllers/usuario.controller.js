
const UsuarioService = require("../services/usuario.service");

class UsuarioController {

    static async obtenerUsuarios(req, res) {
        try {
            const usuarios = await UsuarioService.obtenerUsuarios();
            return res.status(200).json(usuarios);
        } catch (error) {
            console.error("Error al obtener usuarios:", error.message);
            return res.status(500).json({
                mensaje: "Error al obtener los usuarios"
            });
        }
    }

    static async obtenerUsuario(req, res) {
        try {
            const usuario = await UsuarioService.obtenerUsuario(req.params.id);

            if (!usuario) {
                return res.status(404).json({
                    mensaje: "Usuario no encontrado"
                });
            }

            return res.status(200).json(usuario);
        } catch (error) {
            console.error("Error al obtener usuario:", error.message);
            return res.status(500).json({
                mensaje: "Error al obtener el usuario"
            });
        }
    }

    static async crearUsuario(req, res) {
        try {
            const { nombre, correo, password } = req.body;

            if (!nombre || !correo || !password) {
                return res.status(400).json({
                    mensaje: "El nombre, correo y contraseña son obligatorios"
                });
            }

            const usuario = await UsuarioService.crearUsuario(req.body);

            return res.status(201).json(usuario);
        } catch (error) {
            console.error("Error al registrar usuario:", error.message);

            if (error.status === 400 || error.status === 409) {
                return res.status(error.status).json({
                    mensaje: error.message
                });
            }

            if (error.code === "23505") {
                return res.status(409).json({
                    mensaje: "El correo ya está registrado"
                });
            }

            return res.status(500).json({
                mensaje: "Error al crear el usuario"
            });
        }
    }

    static async actualizarUsuario(req, res) {
        try {
            const usuario = await UsuarioService.actualizarUsuario(
                req.params.id,
                req.body
            );

            if (!usuario) {
                return res.status(404).json({
                    mensaje: "Usuario no encontrado"
                });
            }

            return res.status(200).json(usuario);
        } catch (error) {
            console.error("Error al actualizar usuario:", error.message);

            if (error.code === "23505") {
                return res.status(409).json({
                    mensaje: "El correo ya está registrado"
                });
            }

            return res.status(500).json({
                mensaje: "Error al actualizar el usuario"
            });
        }
    }

    static async eliminarUsuario(req, res) {
        try {
            const eliminado = await UsuarioService.eliminarUsuario(
                req.params.id
            );

            if (!eliminado) {
                return res.status(404).json({
                    mensaje: "Usuario no encontrado"
                });
            }

            return res.status(204).send();
        } catch (error) {
            console.error("Error al eliminar usuario:", error.message);

            return res.status(500).json({
                mensaje: "Error al eliminar el usuario"
            });
        }
    }
}

module.exports = UsuarioController;
