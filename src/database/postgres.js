
const { Pool } = require("pg");

if (!process.env.DATABASE_URL) {
    throw new Error("Falta configurar DATABASE_URL");
}

const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    connectionTimeoutMillis: 10000,
    idleTimeoutMillis: 30000,
    max: 10
});

pool.on("error", (error) => {
    console.error("Error de conexión PostgreSQL:", error.message);
});

async function probarConexion() {
    const resultado = await pool.query("SELECT NOW() AS fecha");
    console.log("PostgreSQL conectado correctamente");
    return resultado.rows[0];
}

module.exports = {
    pool,
    probarConexion
};
