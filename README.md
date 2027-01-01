# Sistema de Control de Rescate y Adopción Animal - API REST

Servicio web (backend) del sistema de rescate de un refugio de animales. Permite registrar, consultar, actualizar y eliminar casos de rescate (CRUD) y guarda los datos en una base de datos PostgreSQL.

Proyecto de la asignatura Desarrollo de Sistemas Informáticos - Universidad Técnica de Manabí.
Autor: Byron Ruben Clemente Borbor

## Tecnologías
- **Node.js** (versión 18 o superior)
- **Express**: servidor y rutas de la API
- **PostgreSQL** con el paquete **pg**: base de datos relacional
- **dotenv**: variables de entorno
- **cors**: permite que una página web consuma la API
- **nodemon**: reinicia el servidor al guardar cambios (solo desarrollo)

## Estructura
```
Actividad1/
├── backend/
│   ├── src/
│   │   ├── config/db.js                Conexión a PostgreSQL
│   │   ├── models/Rescate.js           Consultas SQL de la tabla rescates
│   │   ├── validators/rescateValidator.js   Validación de los datos
│   │   ├── controllers/rescateController.js Lógica de cada endpoint
│   │   ├── routes/rescateRoutes.js     Rutas de /rescates
│   │   ├── middleware/errorHandler.js  Manejo de errores
│   │   ├── app.js                      Configuración de Express
│   │   ├── server.js                   Arranque del servidor
│   │   ├── init-db.js                  Crea la base de datos y la tabla
│   │   └── seed.js                     Datos de ejemplo
│   ├── package.json
│   └── .env.example
├── db/                                 schema.sql, datos de ejemplo y diseño de la base
└── docs/API.md                         Documentación de los endpoints
```

## Requisitos previos
1. **Node.js** (https://nodejs.org). Para comprobarlo: `node -v`
2. **PostgreSQL** (https://www.postgresql.org/download/) encendido, y la contraseña del usuario `postgres` que se eligió al instalarlo.

## Cómo ejecutarlo
1. Abre una terminal en la carpeta `backend`:
   ```bash
   cd backend
   ```
2. Instala las dependencias:
   ```bash
   npm install
   ```
3. Crea el archivo de configuración copiando el ejemplo:
   ```bash
   cp .env.example .env
   ```
   Abre `.env` y escribe tu contraseña de PostgreSQL en `DB_PASSWORD`.
4. Crea la base de datos y la tabla:
   ```bash
   npm run db:init
   ```
5. (Opcional) Carga datos de ejemplo:
   ```bash
   npm run seed
   ```
6. Enciende el servidor:
   ```bash
   npm start
   ```
   En desarrollo puedes usar `npm run dev`.
7. Debe aparecer `Base de datos conectada: rescates_db` y `Servidor listo en http://localhost:3000`.
8. Abre `http://localhost:3000/rescates` en el navegador o prueba la API con Postman o cURL.

## Endpoints
| Método | Ruta | Descripción |
|---|---|---|
| GET | `/rescates` | Lista todos los casos |
| GET | `/rescates/:id` | Busca un caso |
| POST | `/rescates` | Registra un caso |
| PUT | `/rescates/:id` | Actualiza un caso |
| DELETE | `/rescates/:id` | Elimina un caso |

La documentación completa, con ejemplos, está en [docs/API.md](docs/API.md).
El diseño de la base de datos está en [db/README.md](db/README.md).

## Ejemplo rápido
```bash
curl -X POST http://localhost:3000/rescates \
  -H "Content-Type: application/json" \
  -d '{"titulo":"Gatita abandonada","descripcion":"Encontrada en una caja","categoria":"Gato","urgencia":"Media"}'
```
Respuesta (201 Created):
```json
{
  "id": 6,
  "titulo": "Gatita abandonada",
  "descripcion": "Encontrada en una caja",
  "categoria": "Gato",
  "urgencia": "Media",
  "estado": "Rescatado",
  "createdAt": "2027-01-02T15:04:05.123Z",
  "updatedAt": "2027-01-02T15:04:05.123Z"
}
```

## Capturas
*(Aquí se agregan las capturas de las pruebas en Postman: GET, POST, PUT y DELETE.)*

## Problemas comunes
| Mensaje | Qué significa |
|---|---|
| `password authentication failed for user "postgres"` | La contraseña de `DB_PASSWORD` en `.env` no es la correcta |
| `database "rescates_db" does not exist` | Falta ejecutar `npm run db:init` |
| `connect ECONNREFUSED ...:5432` | PostgreSQL está apagado o el puerto `DB_PORT` no coincide |
| `client password must be a string` | Falta crear el archivo `.env` o escribir `DB_PASSWORD` |
| `npm` no se reconoce | Node.js no está instalado, o hay que reiniciar la terminal |
| El puerto 3000 está ocupado | Cambia `PORT` en el archivo `.env` |