
const JuegoService = require("../services/juego.service");

class JuegoController {

    static async obtenerJuegos(req, res) {
        try {
            const juegos = await JuegoService.obtenerJuegos();
            return res.json({
                mensaje: "Lista de juegos",
                datos: juegos
            });
        } catch (error) {
            return JuegoController.error(res, error);
        }
    }

    static async obtenerJuego(req, res) {
        try {
            const juego = await JuegoService.obtenerJuego(req.params.id);
            if (!juego) {
                return res.status(404).json({
                    mensaje: "Juego no encontrado"
                });
            }
            return res.json(juego);
        } catch (error) {
            return JuegoController.error(res, error);
        }
    }

    static async crearJuego(req, res) {
        try {
            const juego = await JuegoService.crearJuego(req.body);
            return res.status(201).json({
                mensaje: "Juego creado correctamente",
                juego
            });
        } catch (error) {
            return JuegoController.error(res, error);
        }
    }

    static async actualizarJuego(req, res) {
        try {
            const juego = await JuegoService.actualizarJuego(
                req.params.id, req.body
            );
            if (!juego) {
                return res.status(404).json({
                    mensaje: "Juego no encontrado"
                });
            }
            return res.json({
                mensaje: "Juego actualizado correctamente",
                juego
            });
        } catch (error) {
            return JuegoController.error(res, error);
        }
    }

    static async eliminarJuego(req, res) {
        try {
            const eliminado = await JuegoService.eliminarJuego(req.params.id);
            if (!eliminado) {
                return res.status(404).json({
                    mensaje: "Juego no encontrado"
                });
            }
            return res.json({
                mensaje: "Juego eliminado correctamente"
            });
        } catch (error) {
            return JuegoController.error(res, error);
        }
    }

    static error(res, error) {
        console.error("Error en juegos:", error.message);
        return res.status(500).json({
            mensaje: "Error interno del servidor"
        });
    }
}

module.exports = JuegoController;
