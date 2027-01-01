// Controlador: lógica de cada endpoint de /rescates
const Rescate = require('../models/Rescate');
const { validarRescate } = require('../validators/rescateValidator');

// El id es un número entero positivo (cabe en el tipo INTEGER de PostgreSQL)
const idValido = (id) => /^\d+$/.test(id) && Number(id) > 0 && Number(id) <= 2147483647;

// Solo se aceptan estos campos del cuerpo de la petición
const CAMPOS = ['titulo', 'descripcion', 'categoria', 'urgencia', 'estado'];
const filtrarCampos = (body = {}) => {
  const datos = {};
  CAMPOS.forEach((campo) => {
    if (body[campo] !== undefined) {
      datos[campo] = typeof body[campo] === 'string' ? body[campo].trim() : body[campo];
    }
  });
  return datos;
};

// GET /rescates  -> lista todos los casos (admite filtros por query)
const listarRescates = async (req, res, next) => {
  try {
    const rescates = await Rescate.listar(req.query);
    res.status(200).json(rescates);
  } catch (error) {
    next(error);
  }
};

// GET /rescates/:id  -> busca un caso específico
const obtenerRescate = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!idValido(id)) return res.status(400).json({ mensaje: 'El id no es válido' });

    const rescate = await Rescate.buscarPorId(id);
    if (!rescate) return res.status(404).json({ mensaje: 'Rescate no encontrado' });

    res.status(200).json(rescate);
  } catch (error) {
    next(error);
  }
};

// POST /rescates  -> registra un nuevo animal rescatado
const crearRescate = async (req, res, next) => {
  try {
    const datos = filtrarCampos(req.body);
    const errores = validarRescate(datos);
    if (errores.length > 0) return res.status(400).json({ mensaje: 'Datos no válidos', errores });

    const nuevo = await Rescate.crear(datos);
    res.status(201).json(nuevo);
  } catch (error) {
    next(error);
  }
};

// PUT /rescates/:id  -> actualiza el estado o los detalles de un caso
const actualizarRescate = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!idValido(id)) return res.status(400).json({ mensaje: 'El id no es válido' });

    const datos = filtrarCampos(req.body);
    if (Object.keys(datos).length === 0) {
      return res.status(400).json({ mensaje: 'Envía al menos un campo para actualizar' });
    }

    const errores = validarRescate(datos, true);
    if (errores.length > 0) return res.status(400).json({ mensaje: 'Datos no válidos', errores });

    const actualizado = await Rescate.actualizar(id, datos);
    if (!actualizado) return res.status(404).json({ mensaje: 'Rescate no encontrado' });

    res.status(200).json(actualizado);
  } catch (error) {
    next(error);
  }
};

// DELETE /rescates/:id  -> elimina un registro
const eliminarRescate = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!idValido(id)) return res.status(400).json({ mensaje: 'El id no es válido' });

    const eliminado = await Rescate.eliminar(id);
    if (!eliminado) return res.status(404).json({ mensaje: 'Rescate no encontrado' });

    res.status(200).json({ mensaje: 'Rescate eliminado correctamente', id: Number(id) });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  listarRescates,
  obtenerRescate,
  crearRescate,
  actualizarRescate,
  eliminarRescate,
};
