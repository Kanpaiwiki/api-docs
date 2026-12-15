# Getting started

The KanpaiWiki public API gives read-only access to the catalogue (works, characters, people, companies and the airing schedule) and to users’ public profiles and lists. With each user’s permission, your app can also read and change their list and favourites (see [Authentication](./authentication)).

- **Base URL:** `https://api.kanpaiwiki.com/api/public/v1`
- **Format:** JSON, REST, `GET` with parameters in the URL.
- **No sign-up:** the catalogue can be read without a token or an account, with a [limit](./limits) per IP.

## Your first request

```bash
curl "https://api.kanpaiwiki.com/api/public/v1/media?search=frieren&limit=1"
```

```json
{
  "data": [
    {
      "id": 350,
      "type": "ANIME",
      "format": "TV",
      "status": "FINISHED",
      "title": {
        "romaji": "Sousou no Frieren",
        "english": "Frieren: Beyond Journey’s End",
        "native": "葬送のフリーレン",
        "spanish": "Frieren: Más allá del final del viaje"
      },
      "season": { "name": "FALL", "year": 2023 },
      "episodes": 28,
      "genres": ["ADVENTURE", "DRAMA", "FANTASY"],
      "cover": {
        "medium": "https://media-api.kanpaiwiki.com/file/…",
        "large": "https://media-api.kanpaiwiki.com/file/…"
      },
      "external_ids": { "anilist": 154587, "mal": 52991 },
      "url": "https://kanpaiwiki.com/anime/350/sousou-no-frieren"
    }
  ],
  "meta": { "next_cursor": "eyJvIjoxfQ", "has_more": true }
}
```

Every successful response puts the data in `data`; lists add `meta` for [pagination](./pagination). Failures return an [`error`](./errors) object.

## From JavaScript

The API allows CORS from any origin, so you can call it straight from the browser:

```js
const res = await fetch('https://api.kanpaiwiki.com/api/public/v1/media/350?include=studios,characters')
const { data } = await res.json()

console.log(data.title.romaji, data.studios.map((s) => s.name.romaji))
```

## What’s available

| Endpoint | What for |
|----------|----------|
| [`GET /media`](/en/reference/media-index) | Search and list works, filtering by type, format, status, season, year, genre, country and source |
| [`GET /media/{id}`](/en/reference/media-show) | A single work; with `include` it adds studios, characters, staff, relations… |
| [`GET /media/lookup`](/en/reference/media-lookup) | Match by AniList or MyAnimeList id |
| [`GET /characters`](/en/reference/characters-index), [`/people`](/en/reference/people-index), [`/companies`](/en/reference/companies-index) | Characters, people and companies |
| [`GET /schedule`](/en/reference/schedule) | Upcoming episode airings |
| [`GET /users/{username}`](/en/reference/users-show) | A public profile and [its list](/en/reference/users-list) |

The [reference](/en/reference/) covers every parameter and the exact shape of each response.

## Bear in mind

- Only published content is exposed. Adult content doesn’t appear unless you use the token of a user who has it turned on (see [Authentication](./authentication)).
- Synopses, biographies and descriptions aren’t included for now.
- Link to the KanpaiWiki page when you show its data: every object comes with its `url`.
- Using the API means accepting its [terms of use](/en/terms).

Built something with the API? [Add it to the list of apps](/en/apps/#add-your-app).
