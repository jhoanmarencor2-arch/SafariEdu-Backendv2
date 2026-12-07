
const AnimalService = require("../services/animal.service");

class AnimalController {

    static async obtenerAnimales(req, res) {
        try {
            const animales = await AnimalService.obtenerAnimales();
            return res.json({
                mensaje: "Lista de animales",
                datos: animales
            });
        } catch (error) {
            return AnimalController.error(res, error);
        }
    }

    static async obtenerAnimal(req, res) {
        try {
            const animal = await AnimalService.obtenerAnimal(req.params.id);
            if (!animal) {
                return res.status(404).json({
                    mensaje: "Animal no encontrado"
                });
            }
            return res.json(animal);
        } catch (error) {
            return AnimalController.error(res, error);
        }
    }

    static async crearAnimal(req, res) {
        try {
            const animal = await AnimalService.crearAnimal(req.body);
            return res.status(201).json({
                mensaje: "Animal creado correctamente",
                animal
            });
        } catch (error) {
            return AnimalController.error(res, error);
        }
    }

    static async actualizarAnimal(req, res) {
        try {
            const animal = await AnimalService.actualizarAnimal(
                req.params.id, req.body
            );
            if (!animal) {
                return res.status(404).json({
                    mensaje: "Animal no encontrado"
                });
            }
            return res.json({
                mensaje: "Animal actualizado correctamente",
                animal
            });
        } catch (error) {
            return AnimalController.error(res, error);
        }
    }

    static async eliminarAnimal(req, res) {
        try {
            const eliminado = await AnimalService.eliminarAnimal(req.params.id);
            if (!eliminado) {
                return res.status(404).json({
                    mensaje: "Animal no encontrado"
                });
            }
            return res.json({
                mensaje: "Animal eliminado correctamente"
            });
        } catch (error) {
            return AnimalController.error(res, error);
        }
    }

    static error(res, error) {
        console.error("Error en animales:", error.message);
        return res.status(500).json({
            mensaje: "Error interno del servidor"
        });
    }
}

module.exports = AnimalController;
