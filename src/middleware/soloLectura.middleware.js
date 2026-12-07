
function soloLectura(req, res, next) {

    const metodosPermitidos = ["GET", "HEAD", "OPTIONS"];

    if (metodosPermitidos.includes(req.method)) {
        return next();
    }

    return res.status(403).json({
        mensaje: "Esta operación está deshabilitada para usuarios públicos"
    });
}

module.exports = soloLectura;
