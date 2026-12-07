let logros = [];


class Logro {


    static obtenerTodos(){

        return logros;

    }



    static buscarPorId(id){

        return logros.find(logro => logro.id == id);

    }



    static crear(logro){

        logros.push(logro);

        return logro;

    }



    static actualizar(id, datos){

        const index = logros.findIndex(
            logro => logro.id == id
        );


        if(index === -1){

            return null;

        }


        logros[index] = {
            ...logros[index],
            ...datos
        };


        return logros[index];

    }



    static eliminar(id){

        const index = logros.findIndex(
            logro => logro.id == id
        );


        if(index === -1){

            return false;

        }


        logros.splice(index,1);

        return true;

    }


}


module.exports = Logro;