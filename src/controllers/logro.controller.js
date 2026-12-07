const LogroService = require("../services/logro.service");


class LogroController {


    static obtenerLogros(req, res) {

        const logros = LogroService.obtenerLogros();

        res.json({

            mensaje: "Lista de logros",
            datos: logros

        });

    }



    static obtenerLogro(req, res) {

        const id = req.params.id;


        const logro = LogroService.obtenerLogro(id);



        if (!logro) {

            return res.status(404).json({
                mensaje: "Logro no encontrado"
            });

        }


        res.json(logro);

    }



    static crearLogro(req, res) {

        const datos = req.body;


        const nuevoLogro = LogroService.crearLogro(datos);



        res.status(201).json({

            mensaje: "Logro creado correctamente",
            logro: nuevoLogro

        });

    }



    static actualizarLogro(req, res) {

        const id = req.params.id;

        const datos = req.body;



        const logroActualizado =
            LogroService.actualizarLogro(id, datos);



        if (!logroActualizado) {

            return res.status(404).json({
                mensaje: "Logro no encontrado"
            });

        }



        res.json({

            mensaje: "Logro actualizado correctamente",
            logro: logroActualizado

        });

    }



    static eliminarLogro(req, res) {

        const id = req.params.id;


        const eliminado =
            LogroService.eliminarLogro(id);



        if (!eliminado) {

            return res.status(404).json({
                mensaje: "Logro no encontrado"
            });

        }



        res.json({

            mensaje: "Logro eliminado correctamente"

        });

    }


}


module.exports = LogroController;