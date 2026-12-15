# Syncing lists

How to keep a user’s list in step between your app and KanpaiWiki: the typical case of a reader or player that records how far the user has got. You need a user token with `lists:read` and `lists:write` (see [Authentication](./authentication)).

## Entries

Each entry is a work on the user’s list:

| Field | Type | Notes |
|-------|------|-------|
| `media` | object | The work, in the same format as [`GET /media/{id}`](/en/reference/media-show) |
| `status` | string | `WATCHING`, `COMPLETED`, `PLANNING`, `DROPPED`, `PAUSED` or `REPEATING` |
| `score` | integer or `null` | Always 1 to 100. If your app uses another scale (10 points, 5 stars), convert it |
| `progress` | integer | Episodes or chapters watched/read |
| `progress_volumes` | integer | Volumes (manga) |
| `started_at`, `finished_at` | `YYYY-MM-DD` or `null` | |
| `repeat_count` | integer | Times it’s been repeated |
| `notes` | string or `null` | Up to 2000 characters |
| `private` | boolean | Private entries don’t show on their public list |
| `updated_at` | ISO 8601 UTC | Last change |

## Reading the list

[`GET /me/list`](/en/reference/me-list-index) returns the whole list, private entries included, from the most recently changed to the oldest. Filter with `type` (`ANIME`, `MANGA`, `SERIE`, `MOVIE`) and `status`.

For a single work: [`GET /me/list/{mediaId}`](/en/reference/me-list-show), or `404 not_in_list` if it isn’t there.

## Matching your works

If your app already has AniList or MyAnimeList ids, [`GET /media/lookup`](/en/reference/media-lookup) gives you the KanpaiWiki ones for up to 50 in a single request. Store them: they’re stable.

## Writing

### Recording progress

The most common case: the user finishes a chapter.

```bash
curl -X PATCH https://api.kanpaiwiki.com/api/public/v1/me/list/4355 \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{"progress": 57}'
```

If you only send `progress`, it works just like the button on the website:

- When it goes above 0, the start date is set if it didn’t have one.
- When it reaches the total number of episodes or chapters, it changes to `COMPLETED` with an end date.

It can’t go over the work’s total (if known): `422 validation_failed` in `fields.progress`.

### Changing the status

A `PATCH` with only `status` also follows the website’s rules: with `COMPLETED`, the end date is filled in and progress is set to the total. If the work isn’t on the list, it’s added.

### Changing several fields

A `PATCH` with several fields changes only those and leaves the rest as they were. If the work isn’t on the list, `status` is needed to add it.

```json
{ "status": "PAUSED", "score": 70, "notes": "Pick it up again in summer" }
```

To remove the score, send `"score": null`.

### Replacing the entry

[`PUT /me/list/{mediaId}`](/en/reference/me-list-replace) saves exactly what you send, with no automatic rules: anything you don’t send goes back to its default (unscored, progress 0, no dates, public). `status` is required. Use it if your app is in charge of the whole entry.

### Removing from the list

[`DELETE /me/list/{mediaId}`](/en/reference/me-list-destroy) responds `204`, even if it was no longer there.

::: tip Same as on the website
Changes made through the API create the same activity on the user’s profile and count towards their stats and badges. If you record lots of entries in one go (an import), space the requests out: respect the [limits](./limits).
:::

## Incremental sync

To avoid downloading the whole list every time, ask only for what has changed:

```bash
curl "https://api.kanpaiwiki.com/api/public/v1/me/list?updated_since=2026-12-01T10:00:00Z" \
  -H "Authorization: Bearer <token>"
```

With `updated_since`:

- Only entries changed **after** that date are returned, from oldest to newest.
- The cursor doesn’t skip or repeat entries even if the user changes something while you paginate.
- When you’re done, store the `updated_at` of the last entry and use it in the next sync.

::: warning Deleted entries don’t show up
If the user removes a work from their list, it doesn’t appear in the incremental sync. Every so often, do a full sync (without `updated_since`) and remove on your side whatever is no longer there.
:::

## Upcoming episodes

[`GET /me/schedule`](/en/reference/me-schedule) is the [schedule](/en/reference/schedule) filtered by the user’s list: by default, what they’re watching (`WATCHING`) or repeating (`REPEATING`), from now to 7 days ahead. With `status=WATCHING,PLANNING`, the ones they plan to watch are included too. It needs `lists:read`.

## Favourites

With `favorites:read` and `favorites:write`:

- [`GET /me/favorites?type=media`](/en/reference/me-favorites-index): favourites of one type (`media`, `character`, `person` or `company`), most recently added first.
- [`PUT /me/favorites/{type}/{id}`](/en/reference/me-favorites-store) and [`DELETE …`](/en/reference/me-favorites-destroy): add or remove. They respond `204` even if it was already there (or already gone).
