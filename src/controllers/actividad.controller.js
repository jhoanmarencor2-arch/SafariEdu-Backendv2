
const ActividadService = require("../services/actividad.service");

class ActividadController {

    static async obtenerActividades(req, res) {
        try {
            const actividades = await ActividadService.obtenerActividades();

            return res.status(200).json({
                mensaje: "Lista de actividades",
                datos: actividades
            });
        } catch (error) {
            console.error("Error al obtener actividades:", error.message);

            return res.status(500).json({
                mensaje: "Error al obtener las actividades"
            });
        }
    }

    static async obtenerActividad(req, res) {
        try {
            const id = req.params.id;

            const actividad = await ActividadService.obtenerActividad(id);

            if (!actividad) {
                return res.status(404).json({
                    mensaje: "Actividad no encontrada"
                });
            }

            return res.status(200).json(actividad);
        } catch (error) {
            console.error("Error al buscar actividad:", error.message);

            return res.status(500).json({
                mensaje: "Error al buscar la actividad"
            });
        }
    }

    static async crearActividad(req, res) {
        try {
            const datos = req.body;

            if (
                !datos.nombre ||
                !datos.descripcion ||
                !datos.tipo ||
                !Number.isInteger(datos.puntos) ||
                datos.puntos < 0 ||
                datos.puntos > 20
            ) {
                return res.status(400).json({
                    mensaje: "Datos de actividad inválidos"
                });
            }

            const nuevaActividad = await ActividadService.crearActividad(datos);

            return res.status(201).json({
                mensaje: "Actividad creada correctamente",
                actividad: nuevaActividad
            });
        } catch (error) {
            console.error("Error al crear actividad:", error.message);

            return res.status(500).json({
                mensaje: "Error al crear la actividad"
            });
        }
    }

    static async actualizarActividad(req, res) {
        try {
            const id = req.params.id;
            const datos = req.body;

            const actividadActualizada =
                await ActividadService.actualizarActividad(id, datos);

            if (!actividadActualizada) {
                return res.status(404).json({
                    mensaje: "Actividad no encontrada"
                });
            }

            return res.status(200).json({
                mensaje: "Actividad actualizada",
                actividad: actividadActualizada
            });
        } catch (error) {
            console.error("Error al actualizar actividad:", error.message);

            return res.status(500).json({
                mensaje: "Error al actualizar la actividad"
            });
        }
    }

    static async eliminarActividad(req, res) {
        try {
            const id = req.params.id;

            const eliminado = await ActividadService.eliminarActividad(id);

            if (!eliminado) {
                return res.status(404).json({
                    mensaje: "Actividad no encontrada"
                });
            }

            return res.status(200).json({
                mensaje: "Actividad eliminada",
                resultado: true
            });
        } catch (error) {
            console.error("Error al eliminar actividad:", error.message);

            return res.status(500).json({
                mensaje: "Error al eliminar la actividad"
            });
        }
    }
}

module.exports = ActividadController;
