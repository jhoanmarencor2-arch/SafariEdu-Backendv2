
const Logro = require("../models/logro.model");

class LogroService {
    static async obtenerLogros() {
        return await Logro.obtenerTodos();
    }

    static async obtenerLogro(id) {
        return await Logro.buscarPorId(id);
    }

    static async crearLogro(datos) {
        const nuevoLogro = {
            id: Date.now(),
            nombre: datos.nombre,
            descripcion: datos.descripcion,
            puntos: datos.puntos
        };

        return await Logro.crear(nuevoLogro);
    }

    static async actualizarLogro(id, datos) {
        return await Logro.actualizar(id, datos);
    }

    static async eliminarLogro(id) {
        return await Logro.eliminar(id);
    }
}

module.exports = LogroService;
