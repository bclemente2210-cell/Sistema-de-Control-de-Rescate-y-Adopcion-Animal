// Rutas de /rescates (se conectan con el controlador)
const express = require('express');
const {
  listarRescates,
  obtenerRescate,
  crearRescate,
  actualizarRescate,
  eliminarRescate,
} = require('../controllers/rescateController');

const router = express.Router();

router.get('/', listarRescates);
router.get('/:id', obtenerRescate);
router.post('/', crearRescate);
router.put('/:id', actualizarRescate);
router.delete('/:id', eliminarRescate);

module.exports = router;
