const AuthService = require("../services/auth.service");

class AuthController {

    static async login(req, res) {

        try {

            const { correo, password } = req.body;

            if (!correo || !password) {
                return res.status(400).json({
                    mensaje: "El correo y la contraseña son obligatorios"
                });
            }

            const resultado = await AuthService.login(correo, password);

            if (!resultado) {
                return res.status(401).json({
                    mensaje: "Correo o contraseña incorrectos"
                });
            }

            res.status(200).json({
                mensaje: "Inicio de sesión exitoso",
                token: resultado.token,
                usuario: resultado.usuario
            });

        } catch (error) {

            res.status(500).json({
                mensaje: "Error en el inicio de sesión",
                error: error.message
            });

        }
    }
}

module.exports = AuthController;