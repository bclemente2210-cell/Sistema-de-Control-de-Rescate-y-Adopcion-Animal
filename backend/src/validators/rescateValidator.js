// Validación de los datos que llegan en POST y PUT
const { CATEGORIAS, URGENCIAS, ESTADOS } = require('../models/Rescate');

// Devuelve una lista de errores (vacía si todo está bien).
// parcial = true en PUT: solo se revisan los campos que vengan en la petición.
const validarRescate = (datos, parcial = false) => {
  const errores = [];
  const falta = (campo) => datos[campo] === undefined || datos[campo] === null || String(datos[campo]).trim() === '';
  const aplica = (campo) => !parcial || datos[campo] !== undefined;

  if (aplica('titulo')) {
    if (falta('titulo')) errores.push('El título es obligatorio');
    else if (typeof datos.titulo !== 'string' || datos.titulo.trim().length < 3) errores.push('El título debe tener al menos 3 caracteres');
    else if (datos.titulo.trim().length > 100) errores.push('El título no puede superar 100 caracteres');
  }

  if (aplica('descripcion')) {
    if (falta('descripcion')) errores.push('La descripción es obligatoria');
    else if (typeof datos.descripcion !== 'string' || datos.descripcion.trim().length > 1000) errores.push('La descripción no puede superar 1000 caracteres');
  }

  if (aplica('categoria')) {
    if (falta('categoria')) errores.push('La categoría es obligatoria');
    else if (!CATEGORIAS.includes(datos.categoria)) errores.push('La categoría debe ser: Perro, Gato o Silvestre');
  }

  if (aplica('urgencia')) {
    if (falta('urgencia')) errores.push('La urgencia es obligatoria');
    else if (!URGENCIAS.includes(datos.urgencia)) errores.push('La urgencia debe ser: Alta, Media o Baja');
  }

  // El estado es opcional al crear (por defecto "Rescatado")
  if (datos.estado !== undefined && !ESTADOS.includes(datos.estado)) {
    errores.push('El estado debe ser: Rescatado, En Tratamiento, En Adopción o Adoptado');
  }

  return errores;
};

module.exports = { validarRescate };
