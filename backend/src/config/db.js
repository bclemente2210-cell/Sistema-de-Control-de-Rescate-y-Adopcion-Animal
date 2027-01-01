// Conexión a PostgreSQL usando un "pool" (grupo de conexiones reutilizables)
const { Pool } = require('pg');

// Los datos se leen del archivo .env (ver .env.example)
const datosConexion = {
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT) || 5432,
  user: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME || 'rescates_db',
};

const pool = new Pool(datosConexion);

// Comprueba que la base de datos responde al encender el servidor
const conectarDB = async () => {
  try {
    await pool.query('SELECT 1');
    console.log('Base de datos conectada:', datosConexion.database);
  } catch (error) {
    console.error('No se pudo conectar a la base de datos:', error.message);
    process.exit(1); // se detiene el servidor si no hay base de datos
  }
};

module.exports = { pool, conectarDB, datosConexion };
