# Versions

The version goes in the URL: `/api/public/v1`.

## What won’t break `v1`

Within a version, only compatible changes are made:

- Adding endpoints, optional parameters or `include` values.
- Adding fields to responses.
- Adding new values to fixed-text fields (`format`, `genres`…).
- Adding error codes.

Build your app so it ignores fields it doesn’t know and doesn’t fail on new values.

## Breaking changes

Removing or renaming fields, or changing their type or meaning, will go in a new version (`v2`). The previous one will be kept for an announced period, with `Deprecation` and `Sunset` headers in its responses and a notice in the [changelog](/en/changelog).
