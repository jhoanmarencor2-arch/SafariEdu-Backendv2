const Aprendizaje = require("../models/aprendizaje.model");


class AprendizajeService {


    static obtenerAprendizajes(){

        return Aprendizaje.obtenerTodos();

    }


    static obtenerAprendizaje(id){

        return Aprendizaje.buscarPorId(id);

    }


    static crearAprendizaje(datos){

        const nuevoAprendizaje = {

            id: Date.now(),
            titulo: datos.titulo,
            tipo: datos.tipo,
            contenido: datos.contenido

        };


        return Aprendizaje.crear(nuevoAprendizaje);

    }


    static actualizarAprendizaje(id, datos){

        return Aprendizaje.actualizar(id, datos);

    }


    static eliminarAprendizaje(id){

        return Aprendizaje.eliminar(id);

    }


}


module.exports = AprendizajeService;