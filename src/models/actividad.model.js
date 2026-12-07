
const { pool } = require("../database/postgres");

class Actividad {

    static async obtenerTodas() {
        const resultado = await pool.query(
            "SELECT id, datos FROM actividades ORDER BY id"
        );

        return resultado.rows.map(fila => fila.datos);
    }

    static async buscarPorId(id) {
        const resultado = await pool.query(
            "SELECT datos FROM actividades WHERE id = $1",
            [id]
        );

        return resultado.rows[0]?.datos || null;
    }

    static async crear(nuevaActividad) {
        await pool.query(
            "INSERT INTO actividades (id, datos) VALUES ($1, $2)",
            [
                nuevaActividad.id,
                JSON.stringify(nuevaActividad)
            ]
        );

        return nuevaActividad;
    }

    static async actualizar(id, datos) {
        const actividad = await this.buscarPorId(id);

        if (!actividad) {
            return null;
        }

        const actualizada = {
            ...actividad,
            ...datos,
            id: actividad.id
        };

        await pool.query(
            "UPDATE actividades SET datos = $1 WHERE id = $2",
            [
                JSON.stringify(actualizada),
                id
            ]
        );

        return actualizada;
    }

    static async eliminar(id) {
        const resultado = await pool.query(
            "DELETE FROM actividades WHERE id = $1",
            [id]
        );

        return resultado.rowCount > 0;
    }
}

module.exports = Actividad;
