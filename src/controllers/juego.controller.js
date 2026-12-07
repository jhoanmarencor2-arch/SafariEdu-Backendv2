const JuegoService = require("../services/juego.service");


class JuegoController {


    static obtenerJuegos(req, res) {

        const juegos = JuegoService.obtenerJuegos();

        res.json({

            mensaje: "Lista de juegos",
            datos: juegos

        });

    }



    static obtenerJuego(req, res) {

        const id = req.params.id;


        const juego = JuegoService.obtenerJuego(id);



        if (!juego) {

            return res.status(404).json({
                mensaje: "Juego no encontrado"
            });

        }


        res.json(juego);

    }



    static crearJuego(req, res) {

        const datos = req.body;


        const nuevoJuego = JuegoService.crearJuego(datos);



        res.status(201).json({

            mensaje: "Juego creado correctamente",
            juego: nuevoJuego

        });

    }



    static actualizarJuego(req, res) {

        const id = req.params.id;

        const datos = req.body;



        const juegoActualizado =
            JuegoService.actualizarJuego(id, datos);



        if (!juegoActualizado) {

            return res.status(404).json({
                mensaje: "Juego no encontrado"
            });

        }



        res.json({

            mensaje: "Juego actualizado correctamente",
            juego: juegoActualizado

        });

    }



    static eliminarJuego(req, res) {

        const id = req.params.id;


        const eliminado =
            JuegoService.eliminarJuego(id);



        if (!eliminado) {

            return res.status(404).json({
                mensaje: "Juego no encontrado"
            });

        }



        res.json({

            mensaje: "Juego eliminado correctamente"

        });

    }


}


module.exports = JuegoController;