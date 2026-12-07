
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");

const { usuarios } = require("../database/conexion");

class AuthService {

    static async login(correo, password) {

        const usuario = usuarios.find(
            usuario => usuario.correo === correo
        );

        if (!usuario) {
            return null;
        }

        const passwordValida = await bcrypt.compare(
            password,
            usuario.password
        );

        if (!passwordValida) {
            return null;
        }

        if (!process.env.JWT_SECRET) {
            throw new Error("JWT_SECRET no está configurado");
        }

        const token = jwt.sign(
            {
                id: usuario.id,
                nombre: usuario.nombre,
                correo: usuario.correo
            },
            process.env.JWT_SECRET,
            {
                algorithm: "HS256",
                expiresIn: "1h"
            }
        );

        return {
            token: token,
            usuario: {
                id: usuario.id,
                nombre: usuario.nombre,
                correo: usuario.correo
            }
        };
    }
}

module.exports = AuthService;
