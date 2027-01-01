// Configuración de la aplicación Express
const express = require('express');
const cors = require('cors');
const rescateRoutes = require('./routes/rescateRoutes');
const errorHandler = require('./middleware/errorHandler');

const app = express();

app.use(cors()); // permite que el frontend consuma la API
app.use(express.json()); // convierte el cuerpo de las peticiones en objetos JS

// Ruta de bienvenida
app.get('/', (req, res) => {
  res.json({
    mensaje: 'API del Sistema de Control de Rescate y Adopción Animal',
    version: '1.0.0',
    endpoints: ['GET /rescates', 'GET /rescates/:id', 'POST /rescates', 'PUT /rescates/:id', 'DELETE /rescates/:id'],
  });
});

app.use('/rescates', rescateRoutes);

// Rutas que no existen
app.use((req, res) => {
  res.status(404).json({ mensaje: 'Ruta no encontrada' });
});

app.use(errorHandler);

module.exports = app;
