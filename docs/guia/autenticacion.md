# Autenticación

La API tiene tres niveles de acceso. Para leer el catálogo no hace falta ninguno.

| Nivel | Cómo se identifica | Qué permite | Límite |
|-------|--------------------|-------------|--------|
| Anónimo | Nada (por IP) | Contenido público | 30 peticiones/min por IP |
| App registrada | Cabecera `X-Client-Id` o token de app | Contenido público, con límites propios de la app | 90 peticiones/min por app |
| En nombre de un usuario | Token OAuth2 del usuario | Además, sus datos según los permisos que conceda | 90 peticiones/min por token |

## Registrar una app

Con tu cuenta de KanpaiWiki, ve a **Ajustes → Desarrollador** ([kanpaiwiki.com/settings/desarrollador](https://kanpaiwiki.com/settings/desarrollador)) y crea una app. Cada cuenta puede tener hasta 5. Al crearla aceptas los [términos de uso de la API](/terminos).

| Campo | Para qué |
|-------|----------|
| Nombre, descripción, web | Lo que ve el usuario al darle permiso |
| URLs de redirección | Adonde vuelve el usuario tras autorizar. Exactas, sin comodines ni `#` |
| Tipo | **Con servidor** (tiene *secret*) o **sin servidor** (SPA, escritorio, móvil: sin *secret*, con PKCE). No se cambia después |

URLs de redirección válidas: `https://…` siempre; `http://localhost` (o `127.0.0.1`) con cualquier puerto; y, solo en apps sin servidor, esquemas propios como `miapp://callback`.

Al crearla verás su `client_id` y, si tiene servidor, su `client_secret`. **El secret solo se muestra esa vez**; si lo pierdes, regenéralo (el anterior deja de valer al momento).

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

## Como app (sin usuario)

Para leer el catálogo con los límites de tu app en vez de los anónimos:

- **Sin servidor**: envía el `client_id` en la cabecera `X-Client-Id`.

  ```bash
  curl https://api.kanpaiwiki.com/api/public/v1/media \
    -H "X-Client-Id: 9b1d…"
  ```

- **Con servidor**: pide un token de app con *client credentials* y úsalo como `Bearer`.

  ```bash
  curl -X POST https://api.kanpaiwiki.com/oauth/token \
    -d grant_type=client_credentials \
    -d client_id=9b1d… \
    -d client_secret=…
  ```

Un `X-Client-Id` desconocido o de una app desactivada devuelve `401 invalid_client`.

## En nombre de un usuario (OAuth2)

Para leer o editar los datos de un usuario, tu app le pide permiso con OAuth2 (*authorization code*). Las apps sin servidor usan **PKCE** obligatoriamente, y solo con `S256`.

### 1. Mandar al usuario a autorizar

Genera un `code_verifier` aleatorio (43–128 caracteres), su `code_challenge` (SHA-256 en base64url) y un `state` aleatorio, y redirige al usuario a:

```
https://kanpaiwiki.com/oauth/authorize
  ?response_type=code
  &client_id=9b1d…
  &redirect_uri=https://miapp.dev/callback
  &scope=profile:read lists:read
  &state=…
  &code_challenge=…
  &code_challenge_method=S256
```

`state` es obligatorio. Si el usuario no ha iniciado sesión, KanpaiWiki se la pide antes. Después ve tu app, quién la ha creado y los permisos que pides, y decide. Si ya te dio esos mismos permisos, vuelve directamente sin preguntar.

### 2. Recibir la vuelta

KanpaiWiki redirige a tu `redirect_uri` con `?code=…&state=…`. Comprueba que `state` es el que mandaste. Si el usuario cancela, llega `?error=access_denied&state=…`.

Si la petición no es válida (app desconocida o desactivada, `redirect_uri` que no está registrada, falta `state`…), el error se le muestra al usuario en KanpaiWiki y **no** se redirige a tu app.

### 3. Canjear el código

```bash
curl -X POST https://api.kanpaiwiki.com/oauth/token \
  -d grant_type=authorization_code \
  -d client_id=9b1d… \
  -d redirect_uri=https://miapp.dev/callback \
  -d code_verifier=… \
  -d code=…
# Apps con servidor: además -d client_secret=…
```

```json
{
  "token_type": "Bearer",
  "expires_in": 3600,
  "access_token": "eyJ0eXAiOiJKV1Qi…",
  "refresh_token": "def50200…"
}
```

Envía el `access_token` en cada petición:

```http
Authorization: Bearer <access_token>
```

### 4. Renovar

El access token caduca a la hora. Renuévalo con el refresh token (válido 90 días). Cada renovación devuelve un refresh token **nuevo** y el anterior deja de valer:

```bash
curl -X POST https://api.kanpaiwiki.com/oauth/token \
  -d grant_type=refresh_token \
  -d client_id=9b1d… \
  -d refresh_token=…
```

### 5. Cerrar sesión

Revoca el token cuando el usuario cierre sesión en tu app ([RFC 7009](https://www.rfc-editor.org/rfc/rfc7009)). Vale el access token o el refresh token, y se revocan los dos:

```bash
curl -X POST https://api.kanpaiwiki.com/oauth/revoke \
  -d client_id=9b1d… \
  -d token=… \
  -d token_type_hint=refresh_token
```

Responde `200` aunque el token no exista o ya esté revocado. El usuario también puede quitarle el acceso a tu app en cualquier momento desde **Ajustes → Apps**: a partir de ahí, sus tokens devuelven `401 invalid_token`.

### Permisos

Pide solo los que necesites, separados por espacios en `scope`:

| Permiso | Da acceso a |
|---------|-------------|
| `profile:read` | Datos básicos del usuario (nunca el email) |
| `lists:read` | Sus listas, incluidas las entradas privadas |
| `lists:write` | Crear, editar y borrar entradas de sus listas |
| `favorites:read` | Sus favoritos |
| `favorites:write` | Añadir y quitar favoritos |
| `notifications:read` | Sus notificaciones y cuántas tiene sin leer |
| `notifications:write` | Marcar sus notificaciones como leídas |

Los endpoints que los usan están en la sección **Mi cuenta** de la [referencia](/referencia/). Para llevar la lista de un usuario al día desde tu app, mira [Sincronizar listas](./sincronizar).

## Extensiones de navegador

Una extensión es una app **sin servidor**: regístrala así y usa PKCE. Para el inicio de sesión, la API de identidad del navegador abre la página de autorización y te devuelve la URL de vuelta:

- **Chrome y navegadores Chromium**: `chrome.identity.launchWebAuthFlow`, con la URL de redirección `https://<id-de-la-extensión>.chromiumapp.org/` (la da `chrome.identity.getRedirectURL()`).
- **Firefox**: `browser.identity.launchWebAuthFlow`, con la URL que da `browser.identity.getRedirectURL()`.

Pon esa URL en las URLs de redirección de tu app. Guarda los tokens en el almacenamiento de la extensión (`chrome.storage.local`), nunca en el de una página web.

Para un contador de notificaciones, consulta [`GET /me/notifications/unread-count`](/referencia/me-notifications-unread-count) como mucho una vez por minuto (por ejemplo, con `chrome.alarms`).
