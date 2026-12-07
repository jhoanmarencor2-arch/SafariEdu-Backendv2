const AnimalService = require("../services/animal.service");


class AnimalController {


    static obtenerAnimales(req, res) {

        const animales = AnimalService.obtenerAnimales();

        res.json({
            mensaje: "Lista de animales",
            datos: animales
        });

    }



    static obtenerAnimal(req, res) {

        const id = req.params.id;

        const animal = AnimalService.obtenerAnimal(id);


        if (!animal) {

            return res.status(404).json({
                mensaje: "Animal no encontrado"
            });

        }


        res.json(animal);

    }



    static crearAnimal(req, res) {

        const datos = req.body;

        const nuevoAnimal = AnimalService.crearAnimal(datos);


        res.status(201).json({

            mensaje: "Animal creado correctamente",
            animal: nuevoAnimal

        });

    }



    static actualizarAnimal(req, res) {

        const id = req.params.id;

        const datos = req.body;


        const animalActualizado = AnimalService.actualizarAnimal(id, datos);



        if (!animalActualizado) {

            return res.status(404).json({
                mensaje: "Animal no encontrado"
            });

        }


        res.json({

            mensaje: "Animal actualizado correctamente",
            animal: animalActualizado

        });

    }



    static eliminarAnimal(req, res) {

        const id = req.params.id;


        const eliminado = AnimalService.eliminarAnimal(id);



        if (!eliminado) {

            return res.status(404).json({
                mensaje: "Animal no encontrado"
            });

        }


        res.json({

            mensaje: "Animal eliminado correctamente"

        });

    }


}


module.exports = AnimalController;