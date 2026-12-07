const Actividad = require("../models/actividad.model");


class ActividadService {


    static obtenerActividades() {

        return Actividad.obtenerTodas();

    }



    static obtenerActividad(id) {

        return Actividad.buscarPorId(id);

    }



    static crearActividad(datos) {


        const nuevaActividad = {

            id: Date.now(),
            nombre: datos.nombre,
            descripcion: datos.descripcion,
            tipo: datos.tipo,
            puntos: datos.puntos

        };


        return Actividad.crear(nuevaActividad);

    }




    static actualizarActividad(id, datos) {


        return Actividad.actualizar(id, datos);


    }





    static eliminarActividad(id) {


        return Actividad.eliminar(id);


    }


}



module.exports = ActividadService;