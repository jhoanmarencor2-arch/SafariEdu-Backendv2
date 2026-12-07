let juegos = [];


class Juego {


    static obtenerTodos(){

        return juegos;

    }



    static buscarPorId(id){

        return juegos.find(juego => juego.id == id);

    }



    static crear(juego){

        juegos.push(juego);

        return juego;

    }



    static actualizar(id, datos){

        const index = juegos.findIndex(
            juego => juego.id == id
        );


        if(index === -1){

            return null;

        }


        juegos[index] = {
            ...juegos[index],
            ...datos
        };


        return juegos[index];

    }



    static eliminar(id){

        const index = juegos.findIndex(
            juego => juego.id == id
        );


        if(index === -1){

            return false;

        }


        juegos.splice(index,1);

        return true;

    }


}


module.exports = Juego;