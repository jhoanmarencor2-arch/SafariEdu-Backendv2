
const Aprendizaje = require("../models/aprendizaje.model");

class AprendizajeService {
    static async obtenerAprendizajes() {
        return await Aprendizaje.obtenerTodos();
    }

    static async obtenerAprendizaje(id) {
        return await Aprendizaje.buscarPorId(id);
    }

    static async crearAprendizaje(datos) {
        const nuevoAprendizaje = {
            id: Date.now(),
            titulo: datos.titulo,
            tipo: datos.tipo,
            contenido: datos.contenido
        };

        return await Aprendizaje.crear(nuevoAprendizaje);
    }

    static async actualizarAprendizaje(id, datos) {
        return await Aprendizaje.actualizar(id, datos);
    }

    static async eliminarAprendizaje(id) {
        return await Aprendizaje.eliminar(id);
    }
}

module.exports = AprendizajeService;
