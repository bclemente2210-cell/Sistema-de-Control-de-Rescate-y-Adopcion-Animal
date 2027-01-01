# Base de datos

Se usa **PostgreSQL**, una base de datos relacional: los datos se guardan en tablas con filas y columnas.

- **Base de datos:** `rescates_db`
- **Tabla:** `rescates`
- **Archivos:** `schema.sql` (crea la tabla) y `datos_ejemplo.sql` (datos de prueba)

## Diseño de la tabla `rescates`

| Columna | Tipo | Obligatorio | Valores permitidos |
|---|---|---|---|
| `id` | SERIAL (clave primaria) | Se genera solo | Número entero que aumenta de 1 en 1 |
| `titulo` | VARCHAR(100) | Sí | 3 a 100 caracteres |
| `descripcion` | TEXT | Sí | Texto libre |
| `categoria` | VARCHAR(20) | Sí | `Perro`, `Gato`, `Silvestre` |
| `urgencia` | VARCHAR(10) | Sí | `Alta`, `Media`, `Baja` |
| `estado` | VARCHAR(20) | No (por defecto `Rescatado`) | `Rescatado`, `En Tratamiento`, `En Adopción`, `Adoptado` |
| `created_at` | TIMESTAMPTZ | Se genera solo | Fecha de creación |
| `updated_at` | TIMESTAMPTZ | Se genera solo | Fecha de la última modificación |

Los valores permitidos están protegidos con restricciones `CHECK` en la base de datos: aunque alguien intente guardar un dato incorrecto sin pasar por la API, PostgreSQL lo rechaza.

## Cómo crear la base y la tabla

**Opción A (recomendada): con un solo comando**, desde la carpeta `backend`:
```bash
npm run db:init
```
Crea la base `rescates_db` si no existe y luego la tabla `rescates`. Se puede ejecutar varias veces sin problema.

**Opción B: a mano con pgAdmin**
1. Clic derecho en *Databases* → *Create* → *Database...* y escribe `rescates_db`.
2. Clic derecho sobre `rescates_db` → *Query Tool*.
3. Abre el archivo `db/schema.sql`, pega su contenido y pulsa el botón de ejecutar (▶).

## Cómo cargar datos de ejemplo
**Opción A:** desde la carpeta `backend`:
```bash
npm run seed
```
(borra los datos anteriores de la tabla y carga 5 casos).

**Opción B:** en pgAdmin, *Query Tool* con el contenido de `db/datos_ejemplo.sql`.

## Consultas útiles para revisar los datos
```sql
SELECT * FROM rescates;
SELECT * FROM rescates WHERE urgencia = 'Alta';
SELECT categoria, COUNT(*) FROM rescates GROUP BY categoria;
```
