# Safari.edu - Backend corregido (prototipo local)

1. Instalar Node.js 20+ y ejecutar `npm install`.
2. Iniciar con `npm start`. API en `http://localhost:3000`.
3. Comprobar `http://localhost:3000/api/health`.
4. La persistencia local se guarda en `src/database/safari-data.json` (no subir datos personales a GitHub).
5. Este archivo JSON es una solución local de demostración, **no sustituye** una base de datos SQL ni cumple por sí solo requisitos de seguridad y privacidad.
6. Para el emulador Android, la app llama a `http://10.0.2.2:3000`. En un teléfono físico se debe cambiar `Api.BASE` a la IP LAN del equipo y permitir la conexión.
7. El API heredado mantiene endpoints sin autorización completa: **no desplegar públicamente ni registrar datos reales de menores**.
8. Usar identidades y correos ficticios para la demostración.
