# Pagination

Lists are paginated with a **cursor**. The response includes the next page’s cursor in `meta`:

```json
{
  "data": [ … ],
  "meta": { "next_cursor": "eyJvIjoyNX0", "has_more": true }
}
```

To request the next page, pass that value in `cursor` with the **same** filters and sort:

```bash
curl "https://api.kanpaiwiki.com/api/public/v1/media?type=ANIME&sort=score&cursor=eyJvIjoyNX0"
```

When `has_more` is `false`, `next_cursor` is `null` and there are no more pages.

## Parameters

| Parameter | Values | Default |
|-----------|--------|---------|
| `limit` | 1–100 | 25 |
| `cursor` | The `next_cursor` from the previous response | First page |

## Rules

- **The cursor is opaque.** Don’t build or parse it: its format may change without notice. A malformed cursor returns `400 invalid_cursor`.
- **Same filters and sort.** A cursor only makes sense with the query that produced it.
- **A cap of 10,000 results** per traversal. To go further, narrow it down with filters (by year, season, type…).
- If the catalogue changes while you paginate, an item may be repeated or skipped between pages.

## Example: going through every result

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
