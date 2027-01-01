// Carga casos de ejemplo en la tabla:  npm run seed
require('dotenv').config();
const { pool } = require('./config/db');
const Rescate = require('./models/Rescate');

const ejemplos = [
  { titulo: 'Perro herido en parque central', descripcion: 'Perro mestizo con una herida en la pata trasera, camina con dificultad.', categoria: 'Perro', urgencia: 'Alta', estado: 'En Tratamiento' },
  { titulo: 'Gatita abandonada en caja', descripcion: 'Gatita de unas 6 semanas encontrada en una caja de cartón, sin madre cerca.', categoria: 'Gato', urgencia: 'Media', estado: 'Rescatado' },
  { titulo: 'Ave con ala lastimada', descripcion: 'Ave silvestre que no puede volar, tiene el ala izquierda caída.', categoria: 'Silvestre', urgencia: 'Alta', estado: 'En Tratamiento' },
  { titulo: 'Cachorro en la vía', descripcion: 'Cachorro sano y juguetón encontrado cerca de la carretera.', categoria: 'Perro', urgencia: 'Baja', estado: 'En Adopción' },
  { titulo: 'Gato con signos de maltrato', descripcion: 'Gato adulto muy delgado y con miedo a las personas.', categoria: 'Gato', urgencia: 'Alta', estado: 'Adoptado' },
];

const cargar = async () => {
  await pool.query('TRUNCATE TABLE rescates RESTART IDENTITY'); // vacía la tabla y reinicia los ids
  for (const caso of ejemplos) {
    await Rescate.crear(caso);
  }
  console.log(`Se cargaron ${ejemplos.length} rescates de ejemplo`);
  await pool.end();
};

cargar().catch((error) => {
  console.error('Error al cargar los datos:', error.message);
  process.exit(1);
});
