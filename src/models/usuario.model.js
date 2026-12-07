const { usuarios } = require("../database/conexion");

class Usuario {

    static obtenerTodos() {
        return usuarios.map(usuario => {
            const { password, ...usuarioSinPassword } = usuario;
            return usuarioSinPassword;
        });
    }

    static buscarPorId(id) {
        const usuario = usuarios.find(usuario => usuario.id == id);

        if (!usuario) {
            return null;
        }

        const { password, ...usuarioSinPassword } = usuario;

        return usuarioSinPassword;
    }

    static buscarParaLogin(correo) {
        return usuarios.find(usuario => usuario.correo === correo);
    }

    static crear(datos) {
        usuarios.push(datos);
        const { password, ...seguro } = datos;
        return seguro;
    }

    static actualizar(id, datos) {

        const indice = usuarios.findIndex(usuario => usuario.id == id);

        if (indice === -1) {
            return null;
        }

        usuarios[indice] = {
            ...usuarios[indice],
            ...datos
        };

        const { password, ...usuarioSinPassword } = usuarios[indice];

        return usuarioSinPassword;
    }

    static eliminar(id) {

        const indice = usuarios.findIndex(usuario => usuario.id == id);

        if (indice === -1) {
            return null;
        }

        return Boolean(usuarios.splice(indice, 1).length);
    }

}

module.exports = Usuario;