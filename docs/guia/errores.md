# Errores

Los errores usan los códigos de estado HTTP y un cuerpo con el mismo formato siempre:

```json
{
  "error": {
    "code": "not_found",
    "message": "Recurso no encontrado."
  }
}
```

- **`code`** es estable: úsalo en tu código para decidir qué hacer.
- **`message`** es para personas y puede cambiar; no lo compares.
- Algunos errores añaden campos con más detalle (`fields`, `allowed`…).

## Códigos

| HTTP | `code` | Cuándo |
|------|--------|--------|
| 400 | `bad_request` | Petición mal formada |
| 400 | `invalid_cursor` | El `cursor` no es válido (ver [Paginación](./paginacion)) |
| 400 | `invalid_include` | Valor de `include` no admitido. Trae `allowed` con los válidos |
| 401 | `unauthenticated` | Falta el token de usuario que exige el endpoint |
| 401 | `invalid_token` | Token mal formado, caducado, revocado o de un usuario que ya no existe |
| 401 | `invalid_client` | `X-Client-Id` desconocido o desactivado |
| 403 | `insufficient_scope` | El token no tiene el permiso necesario. Trae `required_scopes` |
| 403 | `account_suspended` | La cuenta del usuario está suspendida |
| 403 | `private_profile` | El perfil o la lista del usuario no es visible para ti |
| 403 | `forbidden` | Sin acceso a ese recurso |
| 404 | `not_found` | No existe, no está publicado o no está visible para ti |
| 404 | `not_in_list` | La obra no está en la lista del usuario (`/me/list/{mediaId}`) |
| 405 | `method_not_allowed` | Método HTTP no admitido en esa ruta |
| 422 | `validation_failed` | Algún parámetro no es válido. Trae `fields` |
| 429 | `rate_limited` | Has superado el [límite](./limites). Trae la cabecera `Retry-After` |
| 500 | `server_error` | Error nuestro. Si se repite, [avísanos](https://github.com/Kanpaiwiki/kanpaiwiki-api-docs/issues) |

Los errores `401` incluyen la cabecera `WWW-Authenticate`.

## Ejemplos

Parámetro no válido:

```json
{
  "error": {
    "code": "validation_failed",
    "message": "Los datos enviados no son válidos.",
    "fields": { "limit": ["The limit field must be between 1 and 100."] }
  }
}
```

`include` no admitido:

```json
{
  "error": {
    "code": "invalid_include",
    "message": "Valores de `include` no válidos: episodes.",
    "allowed": ["synonyms", "studios", "characters", "staff", "relations", "external_links"]
  }
}
```

## Token OAuth

`POST /oauth/token` sigue el estándar de OAuth2 y responde con su propio formato (`error`, `error_description`), no con el de esta página.
