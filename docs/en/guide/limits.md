# Limits

Every request counts towards a per-minute limit that depends on how you [identify yourself](./authentication):

| Level | Limit |
|-------|-------|
| Anonymous | 30 requests/min per IP |
| Registered app (`X-Client-Id` or app token) | 90 requests/min per app |
| User token | 90 requests/min per token |

## Headers

Every response tells you how much you have left:

```http
X-RateLimit-Limit: 30
X-RateLimit-Remaining: 29
```

## Going over

The API responds `429` with the `Retry-After` header (seconds to wait):

```json
{ "error": { "code": "rate_limited", "message": "Too many requests. Wait before retrying." } }
```

## Good practice

- **Cache** what doesn’t change often (works, characters): don’t request it on every visit.
- **Ask for what you need:** use `include` only for what you’ll show, and a `limit` that suits your interface.
- **Batch:** to match a library, use [`/media/lookup`](/en/reference/media-lookup) with up to 50 ids per request instead of one request per work.
- **Respect `Retry-After`** before retrying, with no loops of immediate retries.

Abusive use may lead to access being cut off for an IP or an app.
