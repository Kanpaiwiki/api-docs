# Data format

## Responses

Everything goes inside `data`. Lists add `meta` for [pagination](./pagination):

```json
{ "data": { "id": 350, … } }
{ "data": [ … ], "meta": { "next_cursor": "…", "has_more": true } }
```

Field names are in English and in `snake_case`. A field with no value comes as `null` rather than being left out (except `include` fields, which only appear if you ask for them).

## Optional relations (`include`)

Single items return the basics; the rest is requested with `include`, comma-separated:

```bash
curl "https://api.kanpaiwiki.com/api/public/v1/media/350?include=studios,characters,staff"
```

Each endpoint states in the [reference](/en/reference/) what it supports and the maximum number of items it returns. An unsupported value returns `400 invalid_include`.

## Fixed values

Types, formats, statuses, seasons, genres and so on come as upper-case text, not ids, and are used the same way in filters:

| Field | Examples |
|-------|----------|
| `type` | `ANIME`, `MANGA`, `SERIE`, `MOVIE` |
| `format` | `TV`, `OVA`, `ONA`, `MOVIE`, `SPECIAL`, `MANGA`, `ONE_SHOT`… |
| `status` | `FINISHED`, `RELEASING`, `NOT_YET_RELEASED`… |
| `season.name` | `WINTER`, `SPRING`, `SUMMER`, `FALL` |
| `genres` | `ACTION`, `DRAMA`, `FANTASY`… |
| `country` | Two-letter ISO code: `JP`, `KR`, `CN`… |

```bash
curl "https://api.kanpaiwiki.com/api/public/v1/media?type=ANIME&season=FALL&year=2023&genre=FANTASY,DRAMA"
```

New values may appear over time: handle unknown ones without breaking.

## Dates

- **Points in time** (`updated_at`, `airing_at`…): ISO 8601 in UTC, `2026-11-08T17:36:47Z`.
- **Calendar dates** (a list’s `started_at`): `YYYY-MM-DD`.
- **Partial dates** (release, birth…), because often only the year or the month is known:

```json
"start_date": { "year": 2023, "month": 9, "day": 29 }
"birth_date": { "year": null, "month": 3, "day": 14 }
```

Episodes in the [schedule](/en/reference/schedule) also come with `timezone`, the time zone they air in (`Asia/Tokyo` by default).

## Images

Absolute URLs, ready to use:

| Object | Field | Sizes |
|--------|-------|-------|
| Work | `cover` | `medium`, `large` |
| Work | `banner` | Single URL |
| Character, person, company | `image` | `medium` |
| User | `avatar` | `medium`, plus `large` for those uploaded since late 2026 |
| User | `banner` | Single URL |

Any of them can be `null` if there’s no image.

## Scores

`stats.score` is the average of KanpaiWiki users’ scores, from 1 to 100 (`null` if nobody has scored it). In lists, `score` also goes from 1 to 100.

## Links to KanpaiWiki

Works, characters, people, companies and users come with a `url` pointing to their KanpaiWiki page. Use it to link back.

## Content not included

- Only published content. Anything in draft or withdrawn responds `404`.
- Adult content: only with the token of a user who has it turned on.
- Synopses, biographies and descriptions: not included for now.
