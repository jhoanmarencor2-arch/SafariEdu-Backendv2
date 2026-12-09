
const jwt = require("jsonwebtoken");
const { pool } = require("../database/postgres");

const authMiddleware = async (req, res, next) => {
    const authHeader = req.headers.authorization;

    if (
        !authHeader ||
        !authHeader.startsWith("Bearer ")
    ) {
        return res.status(401).json({
            mensaje: "No se proporcionó un token válido"
        });
    }

    const token = authHeader.slice(7).trim();

    if (!token) {
        return res.status(401).json({
            mensaje: "Token no válido"
        });
    }

    if (!process.env.JWT_SECRET) {
        return res.status(500).json({
            mensaje: "Error de configuración del servidor"
        });
    }

    let usuarioToken;

    try {
        usuarioToken = jwt.verify(
            token,
            process.env.JWT_SECRET,
            { algorithms: ["HS256"] }
        );
    } catch (error) {
        return res.status(401).json({
            mensaje: "Token inválido o expirado"
        });
    }

    try {
        // Verificar que la cuenta exista y siga activa
        const resultado = await pool.query(
            `SELECT id, nombre, correo, estado_cuenta
             FROM usuarios
             WHERE id = $1`,
            [usuarioToken.id]
        );

        const usuario = resultado.rows[0];

        if (!usuario) {
            return res.status(401).json({
                mensaje: "La cuenta ya no existe"
            });
        }

        if (usuario.estado_cuenta !== "activo") {
            return res.status(403).json({
                mensaje: "La cuenta no está habilitada"
            });
        }

        // Utilizar los datos actuales de PostgreSQL
        req.usuario = {
            id: usuario.id,
            nombre: usuario.nombre,
            correo: usuario.correo
        };

        next();

    } catch (error) {
        console.error(
            "Error al verificar la cuenta:",
            error.message
        );

        return res.status(500).json({
            mensaje: "Error al verificar el estado de la cuenta"
        });
    }
};

module.exports = authMiddleware;
