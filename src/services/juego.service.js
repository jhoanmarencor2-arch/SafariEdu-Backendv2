const Juego = require("../models/juego.model");


class JuegoService {


    static obtenerJuegos(){

        return Juego.obtenerTodos();

    }


    static obtenerJuego(id){

        return Juego.buscarPorId(id);

    }


    static crearJuego(datos){

        const nuevoJuego = {

            id: Date.now(),
            nombre: datos.nombre,
            tipo: datos.tipo,
            nivel: datos.nivel,
            puntos: datos.puntos

        };


        return Juego.crear(nuevoJuego);

    }


    static actualizarJuego(id, datos){

        return Juego.actualizar(id, datos);

    }


    static eliminarJuego(id){

        return Juego.eliminar(id);

    }


}


module.exports = JuegoService;