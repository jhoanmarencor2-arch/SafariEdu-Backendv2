let aprendizajes = [];


class Aprendizaje {


    static obtenerTodos(){

        return aprendizajes;

    }



    static buscarPorId(id){

        return aprendizajes.find(
            aprendizaje => aprendizaje.id == id
        );

    }



    static crear(aprendizaje){

        aprendizajes.push(aprendizaje);

        return aprendizaje;

    }



    static actualizar(id, datos){

        const index = aprendizajes.findIndex(
            aprendizaje => aprendizaje.id == id
        );


        if(index === -1){

            return null;

        }


        aprendizajes[index] = {
            ...aprendizajes[index],
            ...datos
        };


        return aprendizajes[index];

    }



    static eliminar(id){

        const index = aprendizajes.findIndex(
            aprendizaje => aprendizaje.id == id
        );


        if(index === -1){

            return false;

        }


        aprendizajes.splice(index,1);

        return true;

    }


}


module.exports = Aprendizaje;