
const LogroService = require("../services/logro.service");

class LogroController {

    static async obtenerLogros(req, res) {
        try {
            const logros = await LogroService.obtenerLogros();
            return res.json({
                mensaje: "Lista de logros",
                datos: logros
            });
        } catch (error) {
            return LogroController.error(res, error);
        }
    }

    static async obtenerLogro(req, res) {
        try {
            const logro = await LogroService.obtenerLogro(req.params.id);
            if (!logro) {
                return res.status(404).json({
                    mensaje: "Logro no encontrado"
                });
            }
            return res.json(logro);
        } catch (error) {
            return LogroController.error(res, error);
        }
    }

    static async crearLogro(req, res) {
        try {
            const logro = await LogroService.crearLogro(req.body);
            return res.status(201).json({
                mensaje: "Logro creado correctamente",
                logro
            });
        } catch (error) {
            return LogroController.error(res, error);
        }
    }

    static async actualizarLogro(req, res) {
        try {
            const logro = await LogroService.actualizarLogro(
                req.params.id, req.body
            );
            if (!logro) {
                return res.status(404).json({
                    mensaje: "Logro no encontrado"
                });
            }
            return res.json({
                mensaje: "Logro actualizado correctamente",
                logro
            });
        } catch (error) {
            return LogroController.error(res, error);
        }
    }

    static async eliminarLogro(req, res) {
        try {
            const eliminado = await LogroService.eliminarLogro(req.params.id);
            if (!eliminado) {
                return res.status(404).json({
                    mensaje: "Logro no encontrado"
                });
            }
            return res.json({
                mensaje: "Logro eliminado correctamente"
            });
        } catch (error) {
            return LogroController.error(res, error);
        }
    }

    static error(res, error) {
        console.error("Error en logros:", error.message);
        return res.status(500).json({
            mensaje: "Error interno del servidor"
        });
    }
}

module.exports = LogroController;
