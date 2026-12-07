
const Actividad = require("../models/actividad.model");

class ActividadService {

    static async obtenerActividades() {
        return await Actividad.obtenerTodas();
    }

    static async obtenerActividad(id) {
        return await Actividad.buscarPorId(id);
    }

    static async crearActividad(datos) {
        const nuevaActividad = {
            id: Date.now(),
            nombre: datos.nombre,
            descripcion: datos.descripcion,
            tipo: datos.tipo,
            puntos: datos.puntos
        };

        return await Actividad.crear(nuevaActividad);
    }

    static async actualizarActividad(id, datos) {
        return await Actividad.actualizar(id, datos);
    }

    static async eliminarActividad(id) {
        return await Actividad.eliminar(id);
    }
}

module.exports = ActividadService;
