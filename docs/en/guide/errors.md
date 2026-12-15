# Errors

Errors use HTTP status codes and a body that always has the same format:

```json
{
  "error": {
    "code": "not_found",
    "message": "Resource not found."
  }
}
```

- **`code`** is stable: use it in your code to decide what to do.
- **`message`** is for humans, in English, and may change; don’t compare it.
- Some errors add fields with more detail (`fields`, `allowed`…).

## Codes

| HTTP | `code` | When |
|------|--------|------|
| 400 | `bad_request` | Malformed request |
| 400 | `invalid_cursor` | The `cursor` isn’t valid (see [Pagination](./pagination)) |
| 400 | `invalid_include` | Unsupported `include` value. Comes with `allowed` listing the valid ones |
| 401 | `unauthenticated` | The user token the endpoint requires is missing |
| 401 | `invalid_token` | Token malformed, expired, revoked or belonging to a user who no longer exists |
| 401 | `invalid_client` | Unknown or disabled `X-Client-Id` |
| 403 | `insufficient_scope` | The token lacks the required permission. Comes with `required_scopes` |
| 403 | `account_suspended` | The user’s account is suspended |
| 403 | `private_profile` | The user’s profile or list isn’t visible to you |
| 403 | `forbidden` | No access to that resource |
| 404 | `not_found` | Doesn’t exist, isn’t published or isn’t visible to you |
| 404 | `not_in_list` | The work isn’t on the user’s list (`/me/list/{mediaId}`) |
| 405 | `method_not_allowed` | HTTP method not supported on that route |
| 422 | `validation_failed` | A parameter isn’t valid. Comes with `fields` |
| 429 | `rate_limited` | You’ve gone over the [limit](./limits). Comes with the `Retry-After` header |
| 500 | `server_error` | Our fault. If it keeps happening, [let us know](https://github.com/Kanpaiwiki/api-docs/issues) |

`401` errors include the `WWW-Authenticate` header.

## Examples

Invalid parameter:

```json
{
  "error": {
    "code": "validation_failed",
    "message": "The given data is invalid.",
    "fields": { "limit": ["The limit field must be between 1 and 100."] }
  }
}
```

Unsupported `include`:

```json
{
  "error": {
    "code": "invalid_include",
    "message": "Invalid `include` values: episodes.",
    "allowed": ["synonyms", "studios", "characters", "staff", "relations", "external_links"]
  }
}
```

## OAuth token

`POST /oauth/token` follows the OAuth2 standard and responds in its own format (`error`, `error_description`), not the one on this page.
