
const Usuario = require("../models/usuario.model");
const bcrypt = require("bcrypt");

class UsuarioService {

    static async obtenerUsuarios() {
        return await Usuario.obtenerTodos();
    }

    static async obtenerUsuario(id) {
        return await Usuario.buscarPorId(id);
    }

    static async crearUsuario(datos) {
        // Validar los campos obligatorios
        if (
            typeof datos.nombre !== "string" ||
            !datos.nombre.trim() ||
            typeof datos.correo !== "string" ||
            !datos.correo.trim() ||
            typeof datos.password !== "string" ||
            datos.password.length < 8
        ) {
            const error = new Error("Datos de registro inválidos");
            error.status = 400;
            throw error;
        }

        // Verificar si el correo ya está registrado
        const existente = await Usuario.buscarParaLogin(
            datos.correo.trim().toLowerCase()
        );

        if (existente) {
            const error = new Error("El correo ya está registrado");
            error.status = 409;
            throw error;
        }

        // Cifrar la contraseña
        const passwordHash = await bcrypt.hash(datos.password, 10);

        // Preparar el nuevo usuario
        const nuevoUsuario = {
            id: Date.now(),
            nombre: datos.nombre.trim(),
            correo: datos.correo.trim().toLowerCase(),
            edad: datos.edad,
            curso: datos.curso,
            password: passwordHash,
            puntos: 0
        };

        // Guardar en PostgreSQL
        return await Usuario.crear(nuevoUsuario);
    }

    static async actualizarUsuario(id, datos) {
        return await Usuario.actualizar(id, datos);
    }

    static async eliminarUsuario(id) {
        return await Usuario.eliminar(id);
    }
}

module.exports = UsuarioService;