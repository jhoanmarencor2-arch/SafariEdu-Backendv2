
const fs = require("fs");
const path = require("path");
const { pool } = require("./postgres");

async function inicializar() {
    const ruta = path.join(__dirname, "tablas.sql");
    const sql = fs.readFileSync(ruta, "utf8");

    // Crear las tablas si todavía no existen
    await pool.query(sql);
    console.log("Tablas de Safari.edu verificadas correctamente");

    // Registrar las actividades iniciales sin duplicarlas
    const actividades = [
        {
            id: 1,
            nombre: "Rompecabezas de animales",
            descripcion: "Juego para aprender nombres de animales",
            tipo: "Juego",
            puntos: 10
        },
        {
            id: 2,
            nombre: "Colorear la selva",
            descripcion: "Actividad creativa de dibujo",
            tipo: "Arte",
            puntos: 5
        }
    ];

    for (const actividad of actividades) {
        await pool.query(
            `INSERT INTO actividades (id, datos)
             VALUES ($1, $2)
             ON CONFLICT (id) DO NOTHING`,
            [actividad.id, JSON.stringify(actividad)]
        );
    }

    console.log("Actividades iniciales verificadas");
}

if (require.main === module) {
    inicializar()
        .then(async () => {
            console.log("Inicialización completada");
            await pool.end();
        })
        .catch(async (error) => {
            console.error("Error de inicialización:", error.message);
            await pool.end();
            process.exitCode = 1;
        });
}

module.exports = { inicializar };
