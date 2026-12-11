# Autenticación

La API tiene tres niveles de acceso. Para leer el catálogo no hace falta ninguno.

| Nivel | Cómo se identifica | Qué permite | Límite |
|-------|--------------------|-------------|--------|
| Anónimo | Nada (por IP) | Contenido público | 30 peticiones/min por IP |
| App registrada | Cabecera `X-Client-Id` o token de app | Contenido público, con límites propios de la app | 90 peticiones/min por app |
| En nombre de un usuario | Token OAuth2 del usuario | Además, sus datos según los permisos que conceda | 90 peticiones/min por token |

::: info Próximamente
El registro de apps y el inicio de sesión con OAuth2 todavía no están abiertos. Mientras tanto, la API se usa en modo anónimo. Esta página se completará cuando lo estén.
:::

## Comprobar cómo te identifica la API

[`GET /`](/referencia/status) devuelve cómo se ha identificado la petición:

```bash
curl https://api.kanpaiwiki.com/api/public/v1
```

```json
{
  "data": {
    "api": "KanpaiWiki",
    "version": "v1",
    "auth": { "type": "anonymous", "client": null, "user": null, "scopes": [] }
  }
}
```

`auth.type` vale `anonymous`, `client` o `user`.

## Apps registradas

Cada app tendrá un `client_id`. Las apps sin servidor (web en el navegador, escritorio, móvil) lo envían en la cabecera `X-Client-Id`; las que tienen servidor pueden pedir un token de app con *client credentials*:

```bash
curl https://api.kanpaiwiki.com/api/public/v1/media \
  -H "X-Client-Id: 9b1d…"
```

Un `X-Client-Id` desconocido o desactivado devuelve `401 invalid_client`.

## En nombre de un usuario (OAuth2)

Para leer o editar los datos de un usuario, la app le pedirá permiso con OAuth2 (*authorization code* + PKCE) y enviará su token en cada petición:

```http
Authorization: Bearer <access_token>
```

Permisos previstos:

| Permiso | Da acceso a |
|---------|-------------|
| `profile:read` | Datos básicos del usuario (nunca el email) |
| `lists:read` | Sus listas, incluidas las entradas privadas |
| `lists:write` | Crear, editar y borrar entradas de sus listas |
| `favorites:read` | Sus favoritos |
| `favorites:write` | Añadir y quitar favoritos |

El token caduca a la hora y se renueva con el *refresh token* (válido 90 días, y cada uso emite uno nuevo).
