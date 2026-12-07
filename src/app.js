
const express = require("express");

const app = express();

// Middleware para recibir JSON
app.use(express.json());

// Middleware de autenticación
const authMiddleware = require("./middleware/auth.middleware");

// Importar rutas
const usuarioRoutes = require("./routes/usuario.routes");
const actividadRoutes = require("./routes/actividad.routes");
const animalRoutes = require("./routes/animal.routes");
const aprendizajeRoutes = require("./routes/aprendizaje.routes");
const juegoRoutes = require("./routes/juego.routes");
const logroRoutes = require("./routes/logro.routes");
const authRoutes = require("./routes/auth.routes");

// Base de datos
const db = require("./database/conexion");
const { guardar } = db;

// Rutas principales
app.use("/usuarios", usuarioRoutes);
app.use("/actividades", actividadRoutes);
app.use("/animales", animalRoutes);
app.use("/aprendizajes", aprendizajeRoutes);
app.use("/juegos", juegoRoutes);
app.use("/logros", logroRoutes);
app.use("/api/auth", authRoutes);

// Ruta de bienvenida
app.get("/", (req, res) => {
    res.json({
        mensaje: "API Safari.edu funcionando correctamente 🐾"
    });
});

// Ruta para comprobar el servidor
app.get("/api/health", (req, res) => {
    res.json({
        estado: "ok",
        persistencia: "archivo JSON"
    });
});

// Consultar progreso del usuario autenticado
app.get("/api/progreso/:id", authMiddleware, (req, res) => {

    if (String(req.usuario.id) !== String(req.params.id)) {
        return res.status(403).json({
            mensaje: "No tienes permiso para acceder a este progreso"
        });
    }

    const usuario = db.usuarios.find(
        u => String(u.id) === String(req.params.id)
    );

    if (!usuario) {
        return res.status(404).json({
            mensaje: "Usuario no encontrado"
        });
    }

    const puntos = usuario.puntos || 0;

    res.json({
        puntos: puntos,
        nivel: Math.floor(puntos / 100) + 1,
        logros: Math.floor(puntos / 50)
    });
});

// Agregar puntos al usuario autenticado
app.post("/api/progreso/:id", authMiddleware, (req, res) => {

    if (String(req.usuario.id) !== String(req.params.id)) {
        return res.status(403).json({
            mensaje: "No tienes permiso para modificar este progreso"
        });
    }

    const usuario = db.usuarios.find(
        u => String(u.id) === String(req.params.id)
    );

    if (!usuario) {
        return res.status(404).json({
            mensaje: "Usuario no encontrado"
        });
    }

    const incremento = Number(req.body.puntos);

    if (
        !Number.isInteger(incremento) ||
        incremento < 1 ||
        incremento > 20
    ) {
        return res.status(400).json({
            mensaje: "Puntos inválidos"
        });
    }

    usuario.puntos = (usuario.puntos || 0) + incremento;

    guardar();

    res.json({
        puntos: usuario.puntos,
        nivel: Math.floor(usuario.puntos / 100) + 1,
        logros: Math.floor(usuario.puntos / 50)
    });
});

// Puerto del servidor
const PORT = process.env.PORT || 3000;

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Servidor ejecutándose en puerto ${PORT}`);
});
