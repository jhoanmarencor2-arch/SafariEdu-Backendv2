const AprendizajeService = require("../services/aprendizaje.service");


class AprendizajeController {


    static obtenerAprendizajes(req, res) {

        const aprendizajes = AprendizajeService.obtenerAprendizajes();

        res.json({
            mensaje: "Lista de aprendizajes",
            datos: aprendizajes
        });

    }



    static obtenerAprendizaje(req, res) {

        const id = req.params.id;

        const aprendizaje = AprendizajeService.obtenerAprendizaje(id);


        if (!aprendizaje) {

            return res.status(404).json({
                mensaje: "Aprendizaje no encontrado"
            });

        }


        res.json(aprendizaje);

    }



    static crearAprendizaje(req, res) {

        const datos = req.body;

        const nuevoAprendizaje = AprendizajeService.crearAprendizaje(datos);


        res.status(201).json({

            mensaje: "Aprendizaje creado correctamente",
            aprendizaje: nuevoAprendizaje

        });

    }



    static actualizarAprendizaje(req, res) {

        const id = req.params.id;

        const datos = req.body;


        const aprendizajeActualizado =
            AprendizajeService.actualizarAprendizaje(id, datos);



        if (!aprendizajeActualizado) {

            return res.status(404).json({
                mensaje: "Aprendizaje no encontrado"
            });

        }


        res.json({

            mensaje: "Aprendizaje actualizado correctamente",
            aprendizaje: aprendizajeActualizado

        });

    }



    static eliminarAprendizaje(req, res) {

        const id = req.params.id;


        const eliminado =
            AprendizajeService.eliminarAprendizaje(id);



        if (!eliminado) {

            return res.status(404).json({
                mensaje: "Aprendizaje no encontrado"
            });

        }


        res.json({

            mensaje: "Aprendizaje eliminado correctamente"

        });

    }


}


module.exports = AprendizajeController;