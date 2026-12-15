---
title: Apps
description: Websites, apps and bots that use the KanpaiWiki public API
aside: false
---

# Apps

Websites, apps, extensions and bots that use the KanpaiWiki public API.

<AppsList />

## Add your app

The list lives in the [repository for these docs](https://github.com/Kanpaiwiki/api-docs). To add yours, open a pull request that adds an entry to [`docs/apps/apps.json`](https://github.com/Kanpaiwiki/api-docs/blob/main/docs/apps/apps.json):

```json
{
  "name": "My reader",
  "description": "Lector de manga que apunta por dónde vas en tu lista de KanpaiWiki.",
  "url": "https://myreader.example",
  "category": "mobile",
  "platforms": ["android", "ios"],
  "uses": ["catalog", "lists"],
  "author": "Your name or username",
  "authorUrl": "https://kanpaiwiki.com/user/your-username",
  "repo": "https://github.com/your-username/my-reader",
  "icon": "my-reader.png"
}
```

| Field | Required | Values |
|-------|----------|--------|
| `name` | Yes | The app’s name |
| `description` | Yes | One or two sentences, in Spanish, without superlatives |
| `url` | Yes | Where it’s used or downloaded |
| `category` | Yes | The section it appears in: `mobile`, `desktop`, `web` (websites and extensions) or `bot` |
| `platforms` | Yes | Where it works: `android`, `ios`, `windows`, `macos`, `linux`, `web`, `chrome`, `firefox`, `discord`, `telegram` |
| `uses` | Yes | What it uses from the API: `catalog`, `lists`, `favorites` |
| `author` | Yes | Your name or username |
| `authorUrl` | No | Your KanpaiWiki profile, GitHub or website |
| `repo` | No | Source code, if it’s open |
| `icon` | No | A square PNG or WebP file (at least 96 × 96 px, at most 100 KB) in `docs/public/apps/`, in the same pull request |

We review every submission before accepting it. To make the list, the app must:

- Work and genuinely use the public API.
- Comply with the [API terms of use](/en/terms).
- Not be named or presented as an official KanpaiWiki app. The “Official” section (the `official` field) is only for apps made by KanpaiWiki itself.

If an app stops working or breaks the terms, we remove it from the list.
