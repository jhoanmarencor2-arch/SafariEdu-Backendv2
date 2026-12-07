const ActividadService = require("../services/actividad.service");


class ActividadController {

    static obtenerActividades(req, res) {
        const actividades = ActividadService.obtenerActividades();

        res.json({
            mensaje: "Lista de actividades",
            datos: actividades
        });
    }


    static obtenerActividad(req, res) {

        const id = req.params.id;

        const actividad = ActividadService.obtenerActividad(id);

        if (!actividad) {
            return res.status(404).json({
                mensaje: "Actividad no encontrada"
            });
        }

        res.json(actividad);
    }


    static crearActividad(req, res) {

        const datos = req.body;

        const nuevaActividad = ActividadService.crearActividad(datos);

        res.status(201).json({
            mensaje: "Actividad creada correctamente",
            actividad: nuevaActividad
        });
    }


    static actualizarActividad(req, res) {

        const id = req.params.id;
        const datos = req.body;

        const actividadActualizada = ActividadService.actualizarActividad(id, datos);

        res.json({
            mensaje: "Actividad actualizada",
            actividad: actividadActualizada
        });
    }


    static eliminarActividad(req, res) {

        const id = req.params.id;

        const eliminado = ActividadService.eliminarActividad(id);


        res.json({
            mensaje: "Actividad eliminada",
            resultado: eliminado
        });

    }

}


module.exports = ActividadController;