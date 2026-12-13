# Paginación

Los listados se paginan por **cursor**. La respuesta trae en `meta` el cursor de la página siguiente:

```json
{
  "data": [ … ],
  "meta": { "next_cursor": "eyJvIjoyNX0", "has_more": true }
}
```

Para pedir la página siguiente, pasa ese valor en `cursor` con los **mismos** filtros y orden:

```bash
curl "https://api.kanpaiwiki.com/api/public/v1/media?type=ANIME&sort=score&cursor=eyJvIjoyNX0"
```

Cuando `has_more` es `false`, `next_cursor` es `null` y no hay más páginas.

## Parámetros

| Parámetro | Valores | Por defecto |
|-----------|---------|-------------|
| `limit` | 1–100 | 25 |
| `cursor` | El `next_cursor` de la respuesta anterior | Primera página |

## Reglas

- **El cursor es opaco.** No lo construyas ni lo interpretes: su formato puede cambiar sin aviso. Un cursor mal formado devuelve `400 invalid_cursor`.
- **Mismos filtros y orden.** Un cursor solo tiene sentido con la consulta que lo generó.
- **Tope de 10 000 resultados** por recorrido. Para llegar más lejos, acota con filtros (por año, temporada, tipo…).
- Si el catálogo cambia mientras paginas, puede repetirse o saltarse algún elemento entre páginas.

## Ejemplo: recorrer todos los resultados

```js
const BASE = 'https://api.kanpaiwiki.com/api/public/v1'

async function* allMedia(params) {
  let cursor = null
  do {
    const query = new URLSearchParams({ ...params, limit: '100', ...(cursor ? { cursor } : {}) })
    const res = await fetch(`${BASE}/media?${query}`)
    const { data, meta } = await res.json()
    yield* data
    cursor = meta.next_cursor
  } while (cursor)
}

for await (const media of allMedia({ type: 'ANIME', year: '2024' })) {
  console.log(media.title.romaji)
}
```
