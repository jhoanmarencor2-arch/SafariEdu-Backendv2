
const Juego = require("../models/juego.model");

class JuegoService {
    static async obtenerJuegos() {
        return await Juego.obtenerTodos();
    }

    static async obtenerJuego(id) {
        return await Juego.buscarPorId(id);
    }

    static async crearJuego(datos) {
        const nuevoJuego = {
            id: Date.now(),
            nombre: datos.nombre,
            tipo: datos.tipo,
            nivel: datos.nivel,
            puntos: datos.puntos
        };

        return await Juego.crear(nuevoJuego);
    }

    static async actualizarJuego(id, datos) {
        return await Juego.actualizar(id, datos);
    }

    static async eliminarJuego(id) {
        return await Juego.eliminar(id);
    }
}

module.exports = JuegoService;
