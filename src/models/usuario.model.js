
const { pool } = require("../database/postgres");

class Usuario {

    static async obtenerTodos() {
        const resultado = await pool.query(
            `SELECT id, nombre, correo, edad, curso,
                    puntos, estado_cuenta
             FROM usuarios
             ORDER BY id`
        );

        return resultado.rows;
    }

    static async buscarPorId(id) {
        const resultado = await pool.query(
            `SELECT id, nombre, correo, edad, curso,
                    puntos, estado_cuenta
             FROM usuarios
             WHERE id = $1`,
            [id]
        );

        return resultado.rows[0] || null;
    }

    static async buscarParaLogin(correo) {
        const resultado = await pool.query(
            `SELECT *
             FROM usuarios
             WHERE correo = $1`,
            [correo]
        );

        return resultado.rows[0] || null;
    }

    static async crear(datos) {
        const resultado = await pool.query(
            `INSERT INTO usuarios (
                id,
                nombre,
                correo,
                edad,
                curso,
                password,
                puntos,
                estado_cuenta
             )
             VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
             RETURNING
                id, nombre, correo, edad,
                curso, puntos, estado_cuenta`,
            [
                datos.id,
                datos.nombre,
                datos.correo,
                datos.edad,
                datos.curso ?? null,
                datos.password,
                datos.puntos ?? 0,
                datos.estado_cuenta
            ]
        );

        return resultado.rows[0];
    }

    static async actualizar(id, datos) {

        // Campos que el usuario puede modificar
        const permitidos = [
            "nombre",
            "correo",
            "curso"
        ];

        const campos = permitidos.filter(
            campo => Object.prototype.hasOwnProperty.call(
                datos,
                campo
            )
        );

        if (campos.length === 0) {
            return this.buscarPorId(id);
        }

        const asignaciones = campos.map(
            (campo, indice) =>
                `${campo} = $${indice + 1}`
        );

        const valores = campos.map(
            campo => datos[campo]
        );

        valores.push(id);

        const resultado = await pool.query(
            `UPDATE usuarios
             SET ${asignaciones.join(", ")}
             WHERE id = $${valores.length}
             RETURNING
                id, nombre, correo, edad,
                curso, puntos, estado_cuenta`,
            valores
        );

        return resultado.rows[0] || null;
    }

    static async eliminar(id) {
        const resultado = await pool.query(
            `DELETE FROM usuarios
             WHERE id = $1`,
            [id]
        );

        return resultado.rowCount > 0;
    }
}

module.exports = Usuario;
