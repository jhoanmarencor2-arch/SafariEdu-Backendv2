
CREATE TABLE IF NOT EXISTS usuarios (
    id BIGINT PRIMARY KEY,
    nombre TEXT NOT NULL,
    correo TEXT NOT NULL UNIQUE,
    edad INTEGER,
    curso TEXT,
    password TEXT NOT NULL,
    puntos INTEGER NOT NULL DEFAULT 0,
    estado_cuenta VARCHAR(30) NOT NULL
        DEFAULT 'pendiente_autorizacion'
);

-- Actualizar tablas creadas anteriormente
ALTER TABLE usuarios
ADD COLUMN IF NOT EXISTS estado_cuenta
VARCHAR(30) NOT NULL DEFAULT 'pendiente_autorizacion';

-- Restringir los estados permitidos
ALTER TABLE usuarios
DROP CONSTRAINT IF EXISTS usuarios_estado_cuenta_check;

ALTER TABLE usuarios
ADD CONSTRAINT usuarios_estado_cuenta_check
CHECK (
    estado_cuenta IN (
        'activo',
        'pendiente_autorizacion',
        'rechazado'
    )
);

CREATE TABLE IF NOT EXISTS animales (
    id BIGINT PRIMARY KEY,
    datos JSONB NOT NULL
);

CREATE TABLE IF NOT EXISTS juegos (
    id BIGINT PRIMARY KEY,
    datos JSONB NOT NULL
);

CREATE TABLE IF NOT EXISTS aprendizajes (
    id BIGINT PRIMARY KEY,
    datos JSONB NOT NULL
);

CREATE TABLE IF NOT EXISTS actividades (
    id BIGINT PRIMARY KEY,
    datos JSONB NOT NULL
);

CREATE TABLE IF NOT EXISTS logros (
    id BIGINT PRIMARY KEY,
    datos JSONB NOT NULL
);
