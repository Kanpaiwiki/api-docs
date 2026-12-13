# Referencia

Todos los endpoints de la API pública, con sus parámetros y la forma exacta de cada respuesta. Se genera a partir de la especificación OpenAPI de la API, así que coincide con lo que está desplegado.

- **URL base:** `https://api.kanpaiwiki.com/api/public/v1`
- **Especificación:** [`openapi.json`](/openapi.json) (OpenAPI 3.1), por si quieres generar un cliente.

Cada página permite probar el endpoint desde el navegador.

| Grupo | Endpoints |
|-------|-----------|
| Estado | [`GET /`](./status) |
| Obras | [`GET /media`](./media-index) · [`GET /media/{id}`](./media-show) · [`GET /media/lookup`](./media-lookup) |
| Personajes | [`GET /characters`](./characters-index) · [`GET /characters/{id}`](./characters-show) |
| Personas | [`GET /people`](./people-index) · [`GET /people/{id}`](./people-show) |
| Compañías | [`GET /companies`](./companies-index) · [`GET /companies/{id}`](./companies-show) |
| Calendario | [`GET /schedule`](./schedule) |
| Usuarios | [`GET /users/{username}`](./users-show) · [`GET /users/{username}/list`](./users-list) |

Formato general, paginación y errores: ver la [guía](/guide/).
