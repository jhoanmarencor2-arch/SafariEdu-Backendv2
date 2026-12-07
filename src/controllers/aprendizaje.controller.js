
const AprendizajeService = require("../services/aprendizaje.service");

class AprendizajeController {

    static async obtenerAprendizajes(req, res) {
        try {
            const aprendizajes = await AprendizajeService.obtenerAprendizajes();
            return res.json({
                mensaje: "Lista de aprendizajes",
                datos: aprendizajes
            });
        } catch (error) {
            return AprendizajeController.error(res, error);
        }
    }

    static async obtenerAprendizaje(req, res) {
        try {
            const aprendizaje = await AprendizajeService.obtenerAprendizaje(
                req.params.id
            );
            if (!aprendizaje) {
                return res.status(404).json({
                    mensaje: "Aprendizaje no encontrado"
                });
            }
            return res.json(aprendizaje);
        } catch (error) {
            return AprendizajeController.error(res, error);
        }
    }

    static async crearAprendizaje(req, res) {
        try {
            const aprendizaje = await AprendizajeService.crearAprendizaje(
                req.body
            );
            return res.status(201).json({
                mensaje: "Aprendizaje creado correctamente",
                aprendizaje
            });
        } catch (error) {
            return AprendizajeController.error(res, error);
        }
    }

    static async actualizarAprendizaje(req, res) {
        try {
            const aprendizaje = await AprendizajeService.actualizarAprendizaje(
                req.params.id, req.body
            );
            if (!aprendizaje) {
                return res.status(404).json({
                    mensaje: "Aprendizaje no encontrado"
                });
            }
            return res.json({
                mensaje: "Aprendizaje actualizado correctamente",
                aprendizaje
            });
        } catch (error) {
            return AprendizajeController.error(res, error);
        }
    }

    static async eliminarAprendizaje(req, res) {
        try {
            const eliminado = await AprendizajeService.eliminarAprendizaje(
                req.params.id
            );
            if (!eliminado) {
                return res.status(404).json({
                    mensaje: "Aprendizaje no encontrado"
                });
            }
            return res.json({
                mensaje: "Aprendizaje eliminado correctamente"
            });
        } catch (error) {
            return AprendizajeController.error(res, error);
        }
    }

    static error(res, error) {
        console.error("Error en aprendizajes:", error.message);
        return res.status(500).json({
            mensaje: "Error interno del servidor"
        });
    }
}

module.exports = AprendizajeController;
