# Sincronizar listas

Cómo llevar la lista de un usuario entre tu app y KanpaiWiki: el caso típico de un lector o un reproductor que apunta por dónde va el usuario. Necesitas un token de usuario con `lists:read` y `lists:write` (ver [Autenticación](./autenticacion)).

## Las entradas

Cada entrada es una obra de la lista del usuario:

| Campo | Tipo | Notas |
|-------|------|-------|
| `media` | objeto | La obra, con el mismo formato que [`GET /media/{id}`](/referencia/media-show) |
| `status` | texto | `WATCHING`, `COMPLETED`, `PLANNING`, `DROPPED`, `PAUSED` o `REPEATING` |
| `score` | entero o `null` | Siempre de 1 a 100. Si tu app usa otra escala (10 puntos, 5 estrellas), convierte |
| `progress` | entero | Episodios o capítulos vistos/leídos |
| `progress_volumes` | entero | Volúmenes (manga) |
| `started_at`, `finished_at` | `YYYY-MM-DD` o `null` | |
| `repeat_count` | entero | Veces que la ha repetido |
| `notes` | texto o `null` | Hasta 2000 caracteres |
| `private` | booleano | Las privadas no salen en su lista pública |
| `updated_at` | ISO 8601 UTC | Última modificación |

## Leer la lista

[`GET /me/list`](/referencia/me-list-index) devuelve toda la lista, privadas incluidas, de la última modificada a la más antigua. Filtra con `type` (`ANIME`, `MANGA`, `SERIE`, `MOVIE`) y `status`.

Para una sola obra: [`GET /me/list/{mediaId}`](/referencia/me-list-show), o `404 not_in_list` si no está.

## Emparejar tus obras

Si tu app ya tiene los ids de AniList o MyAnimeList, [`GET /media/lookup`](/referencia/media-lookup) te da los de KanpaiWiki de hasta 50 en una petición. Guárdalos: son estables.

## Escribir

### Apuntar el progreso

El caso más común: el usuario acaba un capítulo.

```bash
curl -X PATCH https://api.kanpaiwiki.com/api/public/v1/me/list/4355 \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{"progress": 57}'
```

Si solo envías `progress`, funciona igual que el botón de la web:

- Al pasar de 0, se pone la fecha de inicio si no la tenía.
- Al llegar al total de episodios o capítulos, pasa a `COMPLETED` con fecha de fin.

No puede superar el total de la obra (si se conoce): `422 validation_failed` en `fields.progress`.

### Cambiar el estado

`PATCH` con solo `status` también sigue las reglas de la web: con `COMPLETED` se rellenan la fecha de fin y el progreso al total. Si la obra no está en la lista, se añade.

### Cambiar varios campos

`PATCH` con varios campos cambia solo esos y deja el resto como estaba. Si la obra no está en la lista, hace falta `status` para añadirla.

```json
{ "status": "PAUSED", "score": 70, "notes": "Retomar en verano" }
```

Para quitar la puntuación, `"score": null`.

### Reemplazar la entrada

[`PUT /me/list/{mediaId}`](/referencia/me-list-replace) guarda exactamente lo que envías, sin reglas automáticas: lo que no mandes vuelve a su valor por defecto (sin puntuar, progreso 0, sin fechas, pública). `status` es obligatorio. Úsalo si tu app es la que manda sobre la entrada completa.

### Quitar de la lista

[`DELETE /me/list/{mediaId}`](/referencia/me-list-destroy) responde `204`, también si ya no estaba.

::: tip Lo mismo que en la web
Los cambios por la API generan la misma actividad en el perfil del usuario y cuentan para sus estadísticas e insignias. Si apuntas muchas entradas de golpe (una importación), espacia las peticiones: respeta los [límites](./limites).
:::

## Sincronización incremental

Para no descargar la lista entera cada vez, pide solo lo que ha cambiado:

```bash
curl "https://api.kanpaiwiki.com/api/public/v1/me/list?updated_since=2026-12-01T10:00:00Z" \
  -H "Authorization: Bearer <token>"
```

Con `updated_since`:

- Salen solo las entradas modificadas **después** de esa fecha, de la más antigua a la más reciente.
- El cursor no se salta ni repite entradas aunque el usuario cambie algo mientras paginas.
- Al terminar, guarda el `updated_at` de la última entrada y úsalo en la siguiente sincronización.

::: warning Las borradas no aparecen
Si el usuario quita una obra de su lista, no sale en la sincronización incremental. Haz de vez en cuando una sincronización completa (sin `updated_since`) y quita de tu lado lo que ya no esté.
:::

## Próximos episodios

[`GET /me/schedule`](/referencia/me-schedule) es el [calendario](/referencia/schedule) filtrado por la lista del usuario: por defecto, lo que está viendo (`WATCHING`) o repitiendo (`REPEATING`), de ahora a 7 días. Con `status=WATCHING,PLANNING` también salen las que tiene pendientes. Necesita `lists:read`.

## Favoritos

Con `favorites:read` y `favorites:write`:

- [`GET /me/favorites?type=media`](/referencia/me-favorites-index): favoritos de un tipo (`media`, `character`, `person` o `company`), el último añadido primero.
- [`PUT /me/favorites/{type}/{id}`](/referencia/me-favorites-store) y [`DELETE …`](/referencia/me-favorites-destroy): añadir o quitar. Responden `204` aunque ya estuviera (o ya no estuviera).
