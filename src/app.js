
const express = require("express");
const app = express();

app.use(express.json());

const authMiddleware = require("./middleware/auth.middleware");
const { pool } = require("./database/postgres");

const usuarioRoutes = require("./routes/usuario.routes");
const actividadRoutes = require("./routes/actividad.routes");
const animalRoutes = require("./routes/animal.routes");
const aprendizajeRoutes = require("./routes/aprendizaje.routes");
const juegoRoutes = require("./routes/juego.routes");
const logroRoutes = require("./routes/logro.routes");
const authRoutes = require("./routes/auth.routes");


 // Rutas principales de Safari.edu
const soloLectura = require("./middleware/soloLectura.middleware");

app.use("/usuarios", usuarioRoutes);
app.use("/actividades", soloLectura, actividadRoutes);
app.use("/animales", soloLectura, animalRoutes);
app.use("/aprendizajes", soloLectura, aprendizajeRoutes);
app.use("/juegos", soloLectura, juegoRoutes);
app.use("/logros", soloLectura, logroRoutes);
app.use("/api/auth", authRoutes);


// Página principal
app.get("/", (req, res) => {
    res.json({
        mensaje: "API Safari.edu funcionando correctamente 🐾"
    });
});

// Verificar conexión con PostgreSQL
app.get("/api/health", async (req, res) => {
    try {
        await pool.query("SELECT 1");

        return res.status(200).json({
            estado: "ok",
            persistencia: "PostgreSQL"
        });
    } catch (error) {
        console.error("Error de PostgreSQL:", error.message);

        return res.status(503).json({
            estado: "error",
            mensaje: "Base de datos no disponible"
        });
    }
});

// Consultar progreso del usuario
app.get("/api/progreso/:id", authMiddleware, async (req, res) => {
    try {
        const id = req.params.id;

        if (String(req.usuario.id) !== String(id)) {
            return res.status(403).json({
                mensaje: "No tienes permiso para acceder a este progreso"
            });
        }

        const resultado = await pool.query(
            "SELECT puntos FROM usuarios WHERE id = $1",
            [id]
        );

        if (resultado.rows.length === 0) {
            return res.status(404).json({
                mensaje: "Usuario no encontrado"
            });
        }

        const puntos = resultado.rows[0].puntos;

        return res.status(200).json({
            puntos,
            nivel: Math.floor(puntos / 100) + 1,
            logros: Math.floor(puntos / 50)
        });

    } catch (error) {
        console.error("Error al consultar progreso:", error.message);

        return res.status(500).json({
            mensaje: "Error al consultar el progreso"
        });
    }
});

// Sumar puntos al usuario
app.post("/api/progreso/:id", authMiddleware, async (req, res) => {
    try {
        const id = req.params.id;

        if (String(req.usuario.id) !== String(id)) {
            return res.status(403).json({
                mensaje: "No tienes permiso para modificar este progreso"
            });
        }

        const incremento = req.body.puntos;

        if (
            !Number.isInteger(incremento) ||
            incremento < 1 ||
            incremento > 20
        ) {
            return res.status(400).json({
                mensaje: "Puntos inválidos"
            });
        }

        // Incrementar puntos de forma segura en PostgreSQL
        const resultado = await pool.query(
            `UPDATE usuarios
             SET puntos = puntos + $1
             WHERE id = $2
             RETURNING puntos`,
            [incremento, id]
        );

        if (resultado.rows.length === 0) {
            return res.status(404).json({
                mensaje: "Usuario no encontrado"
            });
        }

        const puntos = resultado.rows[0].puntos;

        return res.status(200).json({
            puntos,
            nivel: Math.floor(puntos / 100) + 1,
            logros: Math.floor(puntos / 50)
        });

    } catch (error) {
        console.error("Error al guardar progreso:", error.message);

        return res.status(500).json({
            mensaje: "Error al guardar el progreso"
        });
    }
});

// Iniciar servidor

const { inicializar } = require("./database/inicializar");

const PORT = process.env.PORT || 3000;

async function iniciarServidor() {
    try {
        await inicializar();

        app.listen(PORT, "0.0.0.0", () => {
            console.log(
                `Servidor Safari.edu ejecutándose en puerto ${PORT}`
            );
        });
    } catch (error) {
        console.error(
            "No se pudo iniciar Safari.edu:",
            error.message
        );
        process.exitCode = 1;
    }
}

iniciarServidor();
