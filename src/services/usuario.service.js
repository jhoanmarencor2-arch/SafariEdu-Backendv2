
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

        // Validar campos obligatorios
        if (
            !datos ||
            typeof datos.nombre !== "string" ||
            !datos.nombre.trim() ||
            typeof datos.correo !== "string" ||
            !datos.correo.trim() ||
            typeof datos.password !== "string" ||
            datos.password.length < 8
        ) {
            const error = new Error(
                "Nombre, correo o contraseña inválidos"
            );
            error.status = 400;
            throw error;
        }

        // La edad debe ser un número entero válido
        if (
            !Number.isInteger(datos.edad) ||
            datos.edad < 0 ||
            datos.edad > 120
        ) {
            const error = new Error(
                "Debes proporcionar una edad válida"
            );
            error.status = 400;
            throw error;
        }

        const correo = datos.correo.trim().toLowerCase();

        // Verificar si el correo está registrado
        const existente = await Usuario.buscarParaLogin(correo);

        if (existente) {
            const error = new Error(
                "El correo ya está registrado"
            );
            error.status = 409;
            throw error;
        }

        // Determinar el estado exclusivamente en el servidor
        const estadoCuenta = datos.edad >= 18
            ? "activo"
            : "pendiente_autorizacion";

        // Proteger la contraseña
        const passwordHash = await bcrypt.hash(
            datos.password,
            10
        );

        const nuevoUsuario = {
            id: Date.now(),
            nombre: datos.nombre.trim(),
            correo,
            edad: datos.edad,
            curso: typeof datos.curso === "string"
                ? datos.curso.trim()
                : null,
            password: passwordHash,
            puntos: 0,
            estado_cuenta: estadoCuenta
        };

        return await Usuario.crear(nuevoUsuario);
    }

    static async actualizarUsuario(id, datos) {

        // No permitir modificar la edad mediante
        // la actualización normal del perfil
        if (
            Object.prototype.hasOwnProperty.call(datos, "edad") ||
            Object.prototype.hasOwnProperty.call(datos, "estado_cuenta")
        ) {
            const error = new Error(
                "La edad y el estado de la cuenta no pueden modificarse desde el perfil"
            );
            error.status = 400;
            throw error;
        }

        return await Usuario.actualizar(id, datos);
    }

    static async eliminarUsuario(id) {
        return await Usuario.eliminar(id);
    }
}

module.exports = UsuarioService;
