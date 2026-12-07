
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
const { pool } = require("../database/postgres");

class AuthService {

    static async login(correo, password) {

        // Buscar el usuario en PostgreSQL
        const resultado = await pool.query(
            `SELECT id, nombre, correo, password
             FROM usuarios
             WHERE correo = $1`,
            [correo]
        );

        const usuario = resultado.rows[0];

        // Verificar si existe el usuario
        if (!usuario) {
            return null;
        }

        // Comparar la contraseña con el hash almacenado
        const passwordValida = await bcrypt.compare(
            password,
            usuario.password
        );

        if (!passwordValida) {
            return null;
        }

        // Comprobar que exista la clave JWT
        if (!process.env.JWT_SECRET) {
            throw new Error("JWT_SECRET no está configurado");
        }

        // Generar token JWT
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

        // Devolver el token y los datos del usuario
        return {
            token,
            usuario: {
                id: usuario.id,
                nombre: usuario.nombre,
                correo: usuario.correo
            }
        };
    }
}

module.exports = AuthService;
