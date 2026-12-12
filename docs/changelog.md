# Changelog

Cambios de la API pública, del más reciente al más antiguo.

## 2026-12

**Términos de uso y lista de apps.**

- [Términos de uso de la API](/terminos): qué se puede hacer con la API y sus datos, atribución y datos de los usuarios.
- [Apps](/apps/): lista de apps que usan la API. Añade la tuya con un pull request.

**Datos del usuario (`/me`).**

- `GET /me`: el usuario del token.
- `/me/list`: leer la lista completa (privadas y notas incluidas), añadir, cambiar y quitar entradas, y sincronización incremental con `updated_since`.
- `/me/favorites`: leer, añadir y quitar favoritos de obras, personajes, personas y compañías.
- Nuevo código de error `not_in_list`.

**Apps y OAuth2.**

- Registro de apps en Ajustes → Desarrollador, con o sin servidor.
- Autorización en nombre de un usuario (*authorization code* + PKCE) en `kanpaiwiki.com/oauth/authorize`.
- Tokens de app con *client credentials* y cabecera `X-Client-Id`.
- `POST /oauth/revoke` para cerrar sesión.

**Primera versión (`v1`): catálogo de solo lectura.**

- Obras: búsqueda y listado con filtros, fichas con `include` y emparejado por id de AniList o MyAnimeList.
- Personajes, personas y compañías: búsqueda y fichas.
- Calendario de emisión.
- Perfiles y listas públicas de usuarios.
- Acceso anónimo con límite por IP.
