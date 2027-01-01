// Punto de entrada: conecta la base de datos y enciende el servidor
require('dotenv').config(); // debe ir primero para leer el archivo .env
const app = require('./app');
const { conectarDB } = require('./config/db');

const PORT = process.env.PORT || 3000;

const iniciar = async () => {
  await conectarDB();
  app.listen(PORT, () => {
    console.log(`Servidor listo en http://localhost:${PORT}`);
  });
};

iniciar();
