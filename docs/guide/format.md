# Formato de los datos

## Respuestas

Todo va dentro de `data`. Los listados añaden `meta` para [paginar](./pagination):

```json
{ "data": { "id": 350, … } }
{ "data": [ … ], "meta": { "next_cursor": "…", "has_more": true } }
```

Los nombres de los campos están en inglés y en `snake_case`. Un campo sin valor viene como `null`, no se omite (salvo los de `include`, que solo aparecen si los pides).

## Relaciones opcionales (`include`)

Las fichas devuelven lo básico; lo demás se pide con `include`, separado por comas:

```bash
curl "https://api.kanpaiwiki.com/api/public/v1/media/350?include=studios,characters,staff"
```

Cada endpoint indica en la [referencia](/reference/) qué admite y cuántos elementos devuelve como máximo. Un valor no admitido devuelve `400 invalid_include`.

## Valores fijos

Tipos, formatos, estados, temporadas, géneros, etc. vienen como texto en mayúsculas, no como ids, y se usan igual en los filtros:

| Campo | Ejemplos |
|-------|----------|
| `type` | `ANIME`, `MANGA`, `SERIE`, `MOVIE` |
| `format` | `TV`, `OVA`, `ONA`, `MOVIE`, `SPECIAL`, `MANGA`, `ONE_SHOT`… |
| `status` | `FINISHED`, `RELEASING`, `NOT_YET_RELEASED`… |
| `season.name` | `WINTER`, `SPRING`, `SUMMER`, `FALL` |
| `genres` | `ACTION`, `DRAMA`, `FANTASY`… |
| `country` | Código ISO de dos letras: `JP`, `KR`, `CN`… |

```bash
curl "https://api.kanpaiwiki.com/api/public/v1/media?type=ANIME&season=FALL&year=2023&genre=FANTASY,DRAMA"
```

Pueden aparecer valores nuevos con el tiempo: trata los desconocidos sin romper.

## Fechas

- **Momentos** (`updated_at`, `airing_at`…): ISO 8601 en UTC, `2026-11-08T17:36:47Z`.
- **Fechas de calendario** (`started_at` de una lista): `YYYY-MM-DD`.
- **Fechas incompletas** (estreno, nacimiento…), porque a menudo solo se sabe el año o el mes:

```json
"start_date": { "year": 2023, "month": 9, "day": 29 }
"birth_date": { "year": null, "month": 3, "day": 14 }
```

Los episodios del [calendario](/reference/schedule) traen además `timezone`, la zona horaria en la que se emiten (por defecto `Asia/Tokyo`).

## Imágenes

URLs absolutas, listas para usar:

| Objeto | Campo | Tamaños |
|--------|-------|---------|
| Obra | `cover` | `medium`, `large` |
| Obra | `banner` | URL única |
| Personaje, persona, compañía | `image` | `medium` |
| Usuario | `avatar` | `medium`, y `large` en los subidos desde finales de 2026 |
| Usuario | `banner` | URL única |

Cualquiera puede ser `null` si no hay imagen.

## Puntuaciones

`stats.score` es la media de las puntuaciones de los usuarios de KanpaiWiki, de 1 a 100 (`null` si nadie ha puntuado). En las listas, `score` también va de 1 a 100.

## Enlaces a KanpaiWiki

Obras, personajes, personas, compañías y usuarios traen `url` con su página en KanpaiWiki. Úsala para enlazar de vuelta.

## Contenido no incluido

- Solo contenido publicado. Lo que está en borrador o retirado responde `404`.
- Contenido adulto: solo con el token de un usuario que lo tenga activado.
- Sinopsis, biografías y descripciones: de momento no se incluyen.
