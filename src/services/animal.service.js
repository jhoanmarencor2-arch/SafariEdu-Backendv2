
const Animal = require("../models/animal.model");

class AnimalService {
    static async obtenerAnimales() {
        return await Animal.obtenerTodos();
    }

    static async obtenerAnimal(id) {
        return await Animal.buscarPorId(id);
    }

    static async crearAnimal(datos) {
        const nuevoAnimal = {
            id: Date.now(),
            nombre: datos.nombre,
            especie: datos.especie,
            descripcion: datos.descripcion,
            habitat: datos.habitat
        };

        return await Animal.crear(nuevoAnimal);
    }

    static async actualizarAnimal(id, datos) {
        return await Animal.actualizar(id, datos);
    }

    static async eliminarAnimal(id) {
        return await Animal.eliminar(id);
    }
}

module.exports = AnimalService;
