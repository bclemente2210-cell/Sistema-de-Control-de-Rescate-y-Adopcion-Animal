# Documentación de la API

URL base: `http://localhost:3000`
Todas las respuestas son JSON.

## Endpoints

| Método | Ruta | Descripción | Código de éxito |
|---|---|---|---|
| GET | `/rescates` | Lista todos los casos | 200 |
| GET | `/rescates/:id` | Busca un caso por su id | 200 |
| POST | `/rescates` | Registra un nuevo animal rescatado | 201 |
| PUT | `/rescates/:id` | Actualiza el estado o los detalles de un caso | 200 |
| DELETE | `/rescates/:id` | Elimina un caso | 200 |

Filtros opcionales en el listado: `/rescates?categoria=Gato&urgencia=Alta&estado=Rescatado`

## Campos de un rescate

| Campo | Se envía en POST | Valores |
|---|---|---|
| `titulo` | Obligatorio | 3 a 100 caracteres |
| `descripcion` | Obligatorio | Texto |
| `categoria` | Obligatorio | `Perro`, `Gato`, `Silvestre` |
| `urgencia` | Obligatorio | `Alta`, `Media`, `Baja` |
| `estado` | Opcional (por defecto `Rescatado`) | `Rescatado`, `En Tratamiento`, `En Adopción`, `Adoptado` |

`id`, `createdAt` y `updatedAt` los genera el servidor. En PUT solo hace falta enviar los campos que se quieren cambiar.

## Ejemplo de respuesta (GET /rescates/1)
```json
{
  "id": 1,
  "titulo": "Perro herido en parque central",
  "descripcion": "Perro mestizo con una herida en la pata trasera, camina con dificultad.",
  "categoria": "Perro",
  "urgencia": "Alta",
  "estado": "En Tratamiento",
  "createdAt": "2027-01-02T15:04:05.123Z",
  "updatedAt": "2027-01-02T15:04:05.123Z"
}
```

## Códigos de error
| Código | Cuándo ocurre |
|---|---|
| 400 | Datos no válidos, id que no es un número o JSON roto |
| 404 | El caso o la ruta no existen |
| 500 | Error interno del servidor |

Ejemplo de error 400:
```json
{ "mensaje": "Datos no válidos", "errores": ["El título es obligatorio", "La urgencia es obligatoria"] }
```

## Ejemplos con cURL (Git Bash)

**Listar todos**
```bash
curl http://localhost:3000/rescates
```

**Crear** (devuelve 201 y el caso con su `id`)
```bash
curl -X POST http://localhost:3000/rescates \
  -H "Content-Type: application/json" \
  -d '{"titulo":"Perro herido en parque central","descripcion":"Herida en la pata trasera","categoria":"Perro","urgencia":"Alta"}'
```

**Buscar uno**
```bash
curl http://localhost:3000/rescates/1
```

**Actualizar el estado**
```bash
curl -X PUT http://localhost:3000/rescates/1 \
  -H "Content-Type: application/json" \
  -d '{"estado":"En Adopción"}'
```

**Eliminar**
```bash
curl -X DELETE http://localhost:3000/rescates/1
```

Para ver también el código de estado, agrega `-i` al comando (por ejemplo `curl -i http://localhost:3000/rescates`).

## Pruebas con Postman
1. Crea una petición nueva y elige el método (GET, POST, PUT o DELETE).
2. Escribe la URL, por ejemplo `http://localhost:3000/rescates`.
3. En POST y PUT, ve a **Body → raw → JSON** y pega el JSON.
4. Pulsa **Send** y revisa arriba a la derecha el estado (`200 OK` o `201 Created`) y el JSON de la respuesta.
