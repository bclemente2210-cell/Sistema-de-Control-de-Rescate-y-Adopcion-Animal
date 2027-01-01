// Crea la base de datos (si no existe) y la tabla "rescates":  npm run db:init
require('dotenv').config();
const fs = require('fs');
const path = require('path');
const { Client } = require('pg');
const { datosConexion } = require('./config/db');

const iniciar = async () => {
  // 1. Conectarse a la base "postgres" (siempre existe) para crear rescates_db
  const admin = new Client({ ...datosConexion, database: 'postgres' });
  await admin.connect();
  const existe = await admin.query('SELECT 1 FROM pg_database WHERE datname = $1', [datosConexion.database]);
  if (existe.rowCount === 0) {
    await admin.query(`CREATE DATABASE "${datosConexion.database}"`);
    console.log(`Base de datos "${datosConexion.database}" creada`);
  } else {
    console.log(`La base de datos "${datosConexion.database}" ya existe`);
  }
  await admin.end();

  // 2. Ejecutar db/schema.sql para crear la tabla
  const sql = fs.readFileSync(path.join(__dirname, '..', '..', 'db', 'schema.sql'), 'utf8');
  const cliente = new Client(datosConexion);
  await cliente.connect();
  await cliente.query(sql);
  await cliente.end();
  console.log('Tabla "rescates" lista');
};

iniciar().catch((error) => {
  console.error('Error al preparar la base de datos:', error.message);
  process.exit(1);
});
