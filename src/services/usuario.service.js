const Usuario = require("../models/usuario.model");
const bcrypt = require("bcrypt");

class UsuarioService {

    static obtenerUsuarios() {
        return Usuario.obtenerTodos();
    }

    static obtenerUsuario(id) {
        return Usuario.buscarPorId(id);
    }

    static async crearUsuario(datos) {

        const passwordHash = await bcrypt.hash(datos.password, 10);

        const nuevoUsuario = {
            id: Date.now(),
            nombre: datos.nombre,
            correo: datos.correo,
            edad: datos.edad,
            curso: datos.curso,
            password: passwordHash
        };

        return Usuario.crear(nuevoUsuario);
    }

    static actualizarUsuario(id, datos) {
        return Usuario.actualizar(id, datos);
    }

    static eliminarUsuario(id) {
        return Usuario.eliminar(id);
    }

}

module.exports = UsuarioService;