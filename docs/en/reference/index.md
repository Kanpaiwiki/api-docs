# Reference

Every endpoint in the public API, with its parameters and the exact shape of each response. It’s generated from the API’s OpenAPI specification, so it matches what’s deployed.

- **Base URL:** `https://api.kanpaiwiki.com/api/public/v1`
- **Specification:** [`openapi.json`](/openapi.json) (OpenAPI 3.1), in case you want to generate a client.

Each page lets you try the endpoint from the browser.

| Group | Endpoints |
|-------|-----------|
| Status | [`GET /`](./status) |
| Works | [`GET /media`](./media-index) · [`GET /media/{id}`](./media-show) · [`GET /media/lookup`](./media-lookup) |
| Characters | [`GET /characters`](./characters-index) · [`GET /characters/{id}`](./characters-show) |
| People | [`GET /people`](./people-index) · [`GET /people/{id}`](./people-show) |
| Companies | [`GET /companies`](./companies-index) · [`GET /companies/{id}`](./companies-show) |
| Schedule | [`GET /schedule`](./schedule) |
| Users | [`GET /users/{username}`](./users-show) · [`GET /users/{username}/list`](./users-list) |

General format, pagination and errors: see the [guide](/en/guide/).
