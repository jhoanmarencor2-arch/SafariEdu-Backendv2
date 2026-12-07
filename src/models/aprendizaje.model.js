
const { pool } = require("../database/postgres");

class Aprendizaje {

    static async obtenerTodos() {
        const resultado = await pool.query(
            "SELECT datos FROM aprendizajes ORDER BY id"
        );
        return resultado.rows.map(fila => fila.datos);
    }

    static async buscarPorId(id) {
        const resultado = await pool.query(
            "SELECT datos FROM aprendizajes WHERE id = $1",
            [id]
        );
        return resultado.rows[0]?.datos || null;
    }

    static async crear(datos) {
        await pool.query(
            "INSERT INTO aprendizajes (id, datos) VALUES ($1, $2)",
            [datos.id, JSON.stringify(datos)]
        );
        return datos;
    }

    static async actualizar(id, cambios) {
        const anterior = await this.buscarPorId(id);
        if (!anterior) return null;

        const actualizado = {
            ...anterior,
            ...cambios,
            id: anterior.id
        };

        await pool.query(
            "UPDATE aprendizajes SET datos = $1 WHERE id = $2",
            [JSON.stringify(actualizado), id]
        );

        return actualizado;
    }

    static async eliminar(id) {
        const resultado = await pool.query(
            "DELETE FROM aprendizajes WHERE id = $1",
            [id]
        );
        return resultado.rowCount > 0;
    }
}

module.exports = Aprendizaje;
