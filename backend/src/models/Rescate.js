// Modelo: consultas SQL sobre la tabla "rescates"
const { pool } = require('../config/db');

// Valores permitidos (los mismos que valida la base de datos con CHECK)
const CATEGORIAS = ['Perro', 'Gato', 'Silvestre'];
const URGENCIAS = ['Alta', 'Media', 'Baja'];
const ESTADOS = ['Rescatado', 'En Tratamiento', 'En Adopción', 'Adoptado'];

// Convierte una fila de la base de datos en el JSON que devuelve la API
const aJSON = (fila) => ({
  id: fila.id,
  titulo: fila.titulo,
  descripcion: fila.descripcion,
  categoria: fila.categoria,
  urgencia: fila.urgencia,
  estado: fila.estado,
  createdAt: fila.created_at,
  updatedAt: fila.updated_at,
});

// SELECT: todos los casos, con filtros opcionales
const listar = async (filtros = {}) => {
  const condiciones = [];
  const valores = [];

  ['categoria', 'urgencia', 'estado'].forEach((campo) => {
    if (filtros[campo]) {
      valores.push(filtros[campo]);
      condiciones.push(`${campo} = $${valores.length}`); // $1, $2... evitan inyección SQL
    }
  });

  const where = condiciones.length ? `WHERE ${condiciones.join(' AND ')}` : '';
  const { rows } = await pool.query(
    `SELECT * FROM rescates ${where} ORDER BY created_at DESC, id DESC`,
    valores
  );
  return rows.map(aJSON);
};

// SELECT: un caso por su id
const buscarPorId = async (id) => {
  const { rows } = await pool.query('SELECT * FROM rescates WHERE id = $1', [id]);
  return rows[0] ? aJSON(rows[0]) : null;
};

// INSERT: crea un caso nuevo (el estado por defecto es "Rescatado")
const crear = async ({ titulo, descripcion, categoria, urgencia, estado }) => {
  const { rows } = await pool.query(
    `INSERT INTO rescates (titulo, descripcion, categoria, urgencia, estado)
     VALUES ($1, $2, $3, $4, COALESCE($5, 'Rescatado'))
     RETURNING *`,
    [titulo, descripcion, categoria, urgencia, estado || null]
  );
  return aJSON(rows[0]);
};

// UPDATE: cambia solo los campos enviados
const actualizar = async (id, datos) => {
  const campos = Object.keys(datos); // ya filtrados por el controlador
  const asignaciones = campos.map((campo, i) => `${campo} = $${i + 1}`);
  const valores = campos.map((campo) => datos[campo]);
  valores.push(id);

  const { rows } = await pool.query(
    `UPDATE rescates
     SET ${asignaciones.join(', ')}, updated_at = NOW()
     WHERE id = $${valores.length}
     RETURNING *`,
    valores
  );
  return rows[0] ? aJSON(rows[0]) : null;
};

// DELETE: elimina un caso
const eliminar = async (id) => {
  const { rowCount } = await pool.query('DELETE FROM rescates WHERE id = $1', [id]);
  return rowCount > 0;
};

module.exports = { listar, buscarPorId, crear, actualizar, eliminar, CATEGORIAS, URGENCIAS, ESTADOS };
