# Changelog

Changes to the public API, newest first.

## 2026-12

**New address for images.**

- Images move to `https://img.kanpaiwiki.com`. The previous addresses, on `media-api.kanpaiwiki.com`, redirect (`301`) to the new one. If your app only allows images from certain domains, add the new one.
- New avatars also come with `large` (300 px). Earlier ones still have only `medium`.

**Votes on recommendations.**

- New notification `kind`: `recommendation_voted`, when someone votes on one of the user’s recommendations. `details.vote` is `like` or `dislike` and `details.title` has both titles (“A ↔ B”).

**Notifications in other languages.**

- Each notification now has `details`, with the pieces of the sentence to build it in another language: the work's or notice's title, episode, thread, badge, vote, where you were mentioned and the premiere date in parts (`year`, `month`, `day`, `season`). Always the same keys; `null` when they don't apply to that `kind`.
- `actor` also has `name`, the display name.

**Documentation in English.**

- These docs are now also available in English, at `/en`. The reference is written in English in both languages.

**Response text in English.**

- Error `message` values, including those in `fields`, are in English. The `code` doesn’t change: it’s what your app should compare.
- The `message` of notifications (`/me/notifications`) is also in English. To show them in another language, build the sentence from `kind` and the other fields. Names of works and threads and the text of announcements come as they are.
- Badge names are in English, except franchise and author badges, which carry the proper name. In `premiere_announced`, the date is in English too: “Frieren will premiere in Autumn 2027.”.

**Notifications and personal schedule.**

- New permissions `notifications:read` and `notifications:write`.
- `GET /me/notifications` (with `unread=true` to see only unread ones), `GET /me/notifications/unread-count`, `POST /me/notifications/{id}/read` and `POST /me/notifications/read-all`. Each notification comes with a ready-to-show sentence (`message`), a link and an image.
- `GET /me/schedule`: upcoming episodes of the works on the user’s list.
- Guide for [browser extensions](/en/guide/authentication#browser-extensions).

**Terms of use and list of apps.**

- [API terms of use](/en/terms): what you can do with the API and its data, attribution, and users’ data.
- [Apps](/en/apps/): a list of apps that use the API. Add yours with a pull request.

**User data (`/me`).**

- `GET /me`: the token’s user.
- `/me/list`: read the full list (private entries and notes included), add, change and remove entries, and incremental sync with `updated_since`.
- `/me/favorites`: read, add and remove favourite works, characters, people and companies.
- New error code `not_in_list`.

**Apps and OAuth2.**

- App registration in Settings → Developer, with or without a server.
- Authorisation on behalf of a user (*authorization code* + PKCE) at `kanpaiwiki.com/oauth/authorize`.
- App tokens with *client credentials* and the `X-Client-Id` header.
- `POST /oauth/revoke` to sign out.

**First version (`v1`): read-only catalogue.**

- Works: search and listing with filters, single items with `include`, and matching by AniList or MyAnimeList id.
- Characters, people and companies: search and single items.
- Airing schedule.
- Users’ public profiles and lists.
- Anonymous access with a per-IP limit.
