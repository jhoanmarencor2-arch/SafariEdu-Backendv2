
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
const { pool } = require("../database/postgres");

class AuthService {

    static async login(correo, password) {

        if (
            typeof correo !== "string" ||
            typeof password !== "string"
        ) {
            return null;
        }

        const resultado = await pool.query(
            `SELECT id, nombre, correo, password, estado_cuenta
             FROM usuarios
             WHERE correo = $1`,
            [correo.trim().toLowerCase()]
        );

        const usuario = resultado.rows[0];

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

        // Bloquear cuentas sin autorización parental
        if (usuario.estado_cuenta !== "activo") {
            const error = new Error(
                "La cuenta está pendiente de autorización o no está habilitada"
            );
            error.status = 403;
            throw error;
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
