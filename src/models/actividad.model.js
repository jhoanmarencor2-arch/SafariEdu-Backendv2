let actividades = [

    {
        id: 1,
        nombre: "Rompecabezas de animales",
        descripcion: "Juego para aprender nombres de animales",
        tipo: "Juego",
        puntos: 10
    },

    {
        id: 2,
        nombre: "Colorear la selva",
        descripcion: "Actividad creativa de dibujo",
        tipo: "Arte",
        puntos: 5
    }

];



class Actividad {



    static obtenerTodas(){

        return actividades;

    }



    static buscarPorId(id){

        return actividades.find(
            actividad => actividad.id == id
        );

    }



    static crear(nuevaActividad){

        actividades.push(nuevaActividad);

        return nuevaActividad;

    }




    static actualizar(id, datos){

        const index = actividades.findIndex(
            actividad => actividad.id == id
        );


        if(index === -1){

            return null;

        }


        actividades[index] = {

            ...actividades[index],
            ...datos

        };


        return actividades[index];

    }




    static eliminar(id){


        const index = actividades.findIndex(
            actividad => actividad.id == id
        );


        if(index === -1){

            return false;

        }


        actividades.splice(index,1);


        return true;


    }


}



module.exports = Actividad;