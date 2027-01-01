-- Esquema de la base de datos del Sistema de Control de Rescate y Adopción Animal
-- Base de datos: rescates_db (PostgreSQL)

CREATE TABLE IF NOT EXISTS rescates (
  id          SERIAL PRIMARY KEY,
  titulo      VARCHAR(100) NOT NULL CHECK (char_length(titulo) >= 3),
  descripcion TEXT NOT NULL,
  categoria   VARCHAR(20) NOT NULL
              CHECK (categoria IN ('Perro', 'Gato', 'Silvestre')),
  urgencia    VARCHAR(10) NOT NULL
              CHECK (urgencia IN ('Alta', 'Media', 'Baja')),
  estado      VARCHAR(20) NOT NULL DEFAULT 'Rescatado'
              CHECK (estado IN ('Rescatado', 'En Tratamiento', 'En Adopción', 'Adoptado')),
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
