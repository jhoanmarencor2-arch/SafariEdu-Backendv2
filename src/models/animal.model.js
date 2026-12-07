let animales = [];


class Animal {


    static obtenerTodos(){

        return animales;

    }



    static buscarPorId(id){

        return animales.find(animal => animal.id == id);

    }



    static crear(animal){

        animales.push(animal);

        return animal;

    }



    static actualizar(id, datos){

        const index = animales.findIndex(
            animal => animal.id == id
        );


        if(index === -1){

            return null;

        }


        animales[index] = {
            ...animales[index],
            ...datos
        };


        return animales[index];

    }



    static eliminar(id){

        const index = animales.findIndex(
            animal => animal.id == id
        );


        if(index === -1){

            return false;

        }


        animales.splice(index,1);

        return true;

    }


}


module.exports = Animal;