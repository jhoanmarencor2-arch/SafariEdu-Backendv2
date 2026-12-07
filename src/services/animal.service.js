const Animal = require("../models/animal.model");


class AnimalService {


    static obtenerAnimales(){

        return Animal.obtenerTodos();

    }


    static obtenerAnimal(id){

        return Animal.buscarPorId(id);

    }


    static crearAnimal(datos){

        const nuevoAnimal = {

            id: Date.now(),
            nombre: datos.nombre,
            especie: datos.especie,
            descripcion: datos.descripcion,
            habitat: datos.habitat

        };


        return Animal.crear(nuevoAnimal);

    }


    static actualizarAnimal(id, datos){

        return Animal.actualizar(id, datos);

    }


    static eliminarAnimal(id){

        return Animal.eliminar(id);

    }


}


module.exports = AnimalService;