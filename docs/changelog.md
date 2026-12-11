# Changelog

Cambios de la API pública, del más reciente al más antiguo.

## 2026-12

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
