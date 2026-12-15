# Authentication

The API has three access levels. You don’t need any of them to read the catalogue.

| Level | How it’s identified | What it allows | Limit |
|-------|---------------------|----------------|-------|
| Anonymous | Nothing (by IP) | Public content | 30 requests/min per IP |
| Registered app | `X-Client-Id` header or app token | Public content, with the app’s own limits | 90 requests/min per app |
| On behalf of a user | The user’s OAuth2 token | Their data too, within the permissions they grant | 90 requests/min per token |

## Registering an app

With your KanpaiWiki account, go to **Settings → Developer** ([kanpaiwiki.com/en/settings/developer](https://kanpaiwiki.com/en/settings/developer)) and create an app. Each account can have up to 5. By creating one you accept the [API terms of use](/en/terms).

| Field | What for |
|-------|----------|
| Name, description, website | What users see when they grant permission |
| Redirect URLs | Where users go back to after authorising. Exact, without wildcards or `#` |
| Type | **With a server** (has a *secret*) or **without a server** (SPA, desktop, mobile: no *secret*, uses PKCE). It can’t be changed later |

Valid redirect URLs: `https://…` always; `http://localhost` (or `127.0.0.1`) on any port; and, for serverless apps only, custom schemes such as `myapp://callback`.

When you create it you’ll see its `client_id` and, if it has a server, its `client_secret`. **The secret is only shown that once**; if you lose it, regenerate it (the old one stops working straight away).

## Checking how the API identifies you

[`GET /`](/en/reference/status) returns how the request has been identified:

```bash
curl https://api.kanpaiwiki.com/api/public/v1
```

```json
{
  "data": {
    "api": "KanpaiWiki",
    "version": "v1",
    "auth": { "type": "anonymous", "client": null, "user": null, "scopes": [] }
  }
}
```

`auth.type` is `anonymous`, `client` or `user`.

## As an app (without a user)

To read the catalogue with your app’s limits instead of the anonymous ones:

- **Without a server**: send the `client_id` in the `X-Client-Id` header.

  ```bash
  curl https://api.kanpaiwiki.com/api/public/v1/media \
    -H "X-Client-Id: 9b1d…"
  ```

- **With a server**: request an app token with *client credentials* and use it as a `Bearer` token.

  ```bash
  curl -X POST https://api.kanpaiwiki.com/oauth/token \
    -d grant_type=client_credentials \
    -d client_id=9b1d… \
    -d client_secret=…
  ```

An unknown `X-Client-Id`, or one from a disabled app, returns `401 invalid_client`.

## On behalf of a user (OAuth2)

To read or edit a user’s data, your app asks for their permission with OAuth2 (*authorization code*). Serverless apps must use **PKCE**, and only with `S256`.

### 1. Send the user to authorise

Generate a random `code_verifier` (43–128 characters), its `code_challenge` (SHA-256 in base64url) and a random `state`, and redirect the user to:

```
https://kanpaiwiki.com/oauth/authorize
  ?response_type=code
  &client_id=9b1d…
  &redirect_uri=https://myapp.dev/callback
  &scope=profile:read lists:read
  &state=…
  &code_challenge=…
  &code_challenge_method=S256
```

`state` is required. If the user isn’t signed in, KanpaiWiki asks them to sign in first. Then they see your app, who made it and the permissions you’re asking for, and decide. If they’ve already granted you those same permissions, they go straight back without being asked.

### 2. Handle the redirect

KanpaiWiki redirects to your `redirect_uri` with `?code=…&state=…`. Check that `state` is the one you sent. If the user cancels, you get `?error=access_denied&state=…`.

If the request isn’t valid (unknown or disabled app, a `redirect_uri` that isn’t registered, missing `state`…), the error is shown to the user on KanpaiWiki and they are **not** redirected to your app.

### 3. Exchange the code

```bash
curl -X POST https://api.kanpaiwiki.com/oauth/token \
  -d grant_type=authorization_code \
  -d client_id=9b1d… \
  -d redirect_uri=https://myapp.dev/callback \
  -d code_verifier=… \
  -d code=…
# Apps with a server: add -d client_secret=…
```

```json
{
  "token_type": "Bearer",
  "expires_in": 3600,
  "access_token": "eyJ0eXAiOiJKV1Qi…",
  "refresh_token": "def50200…"
}
```

Send the `access_token` with every request:

```http
Authorization: Bearer <access_token>
```

### 4. Refresh

The access token expires after an hour. Refresh it with the refresh token (valid for 90 days). Each refresh returns a **new** refresh token and the old one stops working:

```bash
curl -X POST https://api.kanpaiwiki.com/oauth/token \
  -d grant_type=refresh_token \
  -d client_id=9b1d… \
  -d refresh_token=…
```

### 5. Sign out

Revoke the token when the user signs out of your app ([RFC 7009](https://www.rfc-editor.org/rfc/rfc7009)). Either the access token or the refresh token will do, and both get revoked:

```bash
curl -X POST https://api.kanpaiwiki.com/oauth/revoke \
  -d client_id=9b1d… \
  -d token=… \
  -d token_type_hint=refresh_token
```

It responds `200` even if the token doesn’t exist or has already been revoked. Users can also remove your app’s access at any time from **Settings → Apps**: from then on, their tokens return `401 invalid_token`.

### Permissions

Ask only for the ones you need, separated by spaces in `scope`:

| Permission | Gives access to |
|------------|-----------------|
| `profile:read` | The user’s basic details (never their email) |
| `lists:read` | Their lists, private entries included |
| `lists:write` | Creating, editing and deleting entries in their lists |
| `favorites:read` | Their favourites |
| `favorites:write` | Adding and removing favourites |
| `notifications:read` | Their notifications and how many are unread |
| `notifications:write` | Marking their notifications as read |

The endpoints that use them are in the **My account** section of the [reference](/en/reference/). To keep a user’s list up to date from your app, see [Syncing lists](./sync).

## Browser extensions

An extension is a **serverless** app: register it as one and use PKCE. To sign in, the browser’s identity API opens the authorisation page and hands you back the redirect URL:

- **Chrome and Chromium browsers**: `chrome.identity.launchWebAuthFlow`, with the redirect URL `https://<extension-id>.chromiumapp.org/` (given by `chrome.identity.getRedirectURL()`).
- **Firefox**: `browser.identity.launchWebAuthFlow`, with the URL given by `browser.identity.getRedirectURL()`.

Add that URL to your app’s redirect URLs. Keep the tokens in the extension’s storage (`chrome.storage.local`), never in a web page’s.

For a notification counter, poll [`GET /me/notifications/unread-count`](/en/reference/me-notifications-unread-count) at most once a minute (for example, with `chrome.alarms`).
