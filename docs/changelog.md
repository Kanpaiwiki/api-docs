# Changelog

Cambios de la API pública, del más reciente al más antiguo.

## 2026-12

**Dirección nueva de las imágenes.**

- Las imágenes pasan a `https://img.kanpaiwiki.com`. Las direcciones anteriores, en `media-api.kanpaiwiki.com`, redirigen (`301`) a la nueva. Si tu app solo admite imágenes de ciertos dominios, añade el nuevo.
- Los avatares nuevos traen también `large` (300 px). Los anteriores siguen teniendo solo `medium`.

**Votos en recomendaciones.**

- `kind` nuevo en las notificaciones: `recommendation_voted`, cuando alguien vota una recomendación del usuario. `details.vote` es `like` o `dislike` y `details.title` lleva los dos títulos («A ↔ B»).

**Notificaciones en otros idiomas.**

- Cada notificación trae `details`, con las piezas de la frase para montarla en otro idioma: título de la obra o del aviso, episodio, hilo, insignia, voto, lugar de la mención y la fecha de estreno en partes (`year`, `month`, `day`, `season`). Siempre las mismas claves; `null` si no aplican a ese `kind`.
- `actor` trae también `name`, el nombre que se muestra.

**Documentación en inglés.**

- Esta documentación está también en inglés, en `/en`. La referencia está escrita en inglés en los dos idiomas.

**Textos de las respuestas en inglés.**

- El `message` de los errores, incluidos los de `fields`, va en inglés. El `code` no cambia: es lo que tu app debe comparar.
- El `message` de las notificaciones (`/me/notifications`) también va en inglés. Para mostrarlas en otro idioma, monta la frase a partir de `kind` y del resto de campos. Los nombres de obras e hilos y el texto de los avisos van tal cual.
- Los nombres de las insignias van en inglés, salvo las de franquicia y autor, que llevan el nombre propio. En `premiere_announced`, la fecha también va en inglés: «Frieren will premiere in Autumn 2027.».

**Notificaciones y calendario propio.**

- Permisos nuevos `notifications:read` y `notifications:write`.
- `GET /me/notifications` (con `unread=true` para ver solo las no leídas), `GET /me/notifications/unread-count`, `POST /me/notifications/{id}/read` y `POST /me/notifications/read-all`. Cada notificación trae la frase lista para mostrar (`message`), enlace e imagen.
- `GET /me/schedule`: próximos episodios de las obras de la lista del usuario.
- Guía para [extensiones de navegador](/guide/authentication#extensiones-de-navegador).

**Términos de uso y lista de apps.**

- [Términos de uso de la API](/terms): qué se puede hacer con la API y sus datos, atribución y datos de los usuarios.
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
