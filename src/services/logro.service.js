const Logro = require("../models/logro.model");


class LogroService {


    static obtenerLogros(){

        return Logro.obtenerTodos();

    }


    static obtenerLogro(id){

        return Logro.buscarPorId(id);

    }


    static crearLogro(datos){

        const nuevoLogro = {

            id: Date.now(),
            nombre: datos.nombre,
            descripcion: datos.descripcion,
            puntos: datos.puntos

        };


        return Logro.crear(nuevoLogro);

    }


    static actualizarLogro(id, datos){

        return Logro.actualizar(id, datos);

    }


    static eliminarLogro(id){

        return Logro.eliminar(id);

    }


}


module.exports = LogroService;