// Manejo centralizado de errores: siempre responde en formato JSON
const errorHandler = (err, req, res, next) => {
  // El cuerpo de la petición no es un JSON correcto
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ mensaje: 'El JSON enviado no es válido' });
  }

  // Errores de PostgreSQL por datos incorrectos (CHECK, tipo de dato, etc.)
  if (err.code === '23514' || err.code === '22P02' || err.code === '22001') {
    return res.status(400).json({ mensaje: 'Datos no válidos' });
  }

  // Cualquier otro error inesperado
  console.error(err);
  res.status(500).json({ mensaje: 'Error interno del servidor' });
};

module.exports = errorHandler;
