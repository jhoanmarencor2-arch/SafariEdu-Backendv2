
const AuthService = require("../services/auth.service");

class AuthController {

    static async login(req, res) {
        try {
            const { correo, password } = req.body;

            // Validar los campos obligatorios
            if (!correo || !password) {
                return res.status(400).json({
                    mensaje: "El correo y la contraseña son obligatorios"
                });
            }

            // Verificar las credenciales del usuario
            const resultado = await AuthService.login(correo, password);

            if (!resultado) {
                return res.status(401).json({
                    mensaje: "Correo o contraseña incorrectos"
                });
            }

            // Inicio de sesión exitoso
            return res.status(200).json({
                mensaje: "Inicio de sesión exitoso",
                token: resultado.token,
                usuario: resultado.usuario
            });

        } catch (error) {
            // Registrar el error solamente en el servidor
            console.error(
                "Error en el inicio de sesión:",
                error.message
            );

            return res.status(500).json({
                mensaje: "Error interno del servidor"
            });
        }
    }
}

module.exports = AuthController;
