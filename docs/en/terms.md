---
title: API terms of use
description: Conditions for using the KanpaiWiki public API
---

# API terms of use

_Last updated: 12 December 2026_

::: info Translation
This is a translation of the [Spanish terms](/terms). If the two versions differ, the Spanish one prevails.
:::

These terms govern the use of the KanpaiWiki public API (`https://api.kanpaiwiki.com/api/public/…`) and of the data it returns. They are in addition to KanpaiWiki’s [Terms and Conditions of Use](https://kanpaiwiki.com/en/legal/terms) and [Privacy Policy](https://kanpaiwiki.com/en/legal/privacy).

By making requests to the API or registering an app, you accept these terms. If you don’t agree, don’t use the API.

## 1. What the API is

A way for third-party websites, apps and bots to read the KanpaiWiki catalogue and, with each user’s permission, to read and change their list and favourites. It’s free and comes with no service guarantee (see [section 8](#_8-availability-and-changes)).

## 2. Your app and your credentials

- You’re responsible for what your app does and for every request made with your credentials.
- Keep the client secret and the tokens secret. Don’t publish them in repositories or put them in apps that run on the device or in the browser: that’s what serverless apps with PKCE are for (see [Authentication](/en/guide/authentication)).
- If you think they’ve leaked, regenerate the secret or delete the app from **Settings → Developer**.
- Your app’s name, description and website must be truthful: they’re what users will see before granting it access.

## 3. Permitted uses

You may use the API to build websites, apps, extensions or bots, commercial ones included, that show the catalogue, help users keep track of their list or integrate with other tools, as long as you comply with these terms.

## 4. Prohibited uses

You may not:

- **Download the catalogue in bulk** or systematically in order to copy it, build a replica of KanpaiWiki or a service that replaces it, or redistribute the database, for any purpose.
- **Sell or resell** access to the API or the data obtained from it.
- **Get around the [limits](/en/guide/limits)**, for example by spreading requests across several apps, accounts or IPs.
- **Pass yourself off as KanpaiWiki**: use its name or logo in a way that makes your app look official or endorsed by us.
- Use users’ data for anything other than what they’ve authorised (see [section 6](#_6-users-data)).
- Use the API to send spam, harass other users, evade moderation or harm the running of KanpaiWiki.
- Break the law or infringe the rights of others.

## 5. Attribution

When you show KanpaiWiki data, say so visibly, for example with “Data from KanpaiWiki” and a link to [kanpaiwiki.com](https://kanpaiwiki.com) or to each item’s `url` field.

You may use the name “KanpaiWiki” to say that your app uses it (“for KanpaiWiki”, “works with KanpaiWiki”), but not as your app’s name or in a way that makes it look official.

## 6. Users’ data

Each user’s lists, favourites and profile belong to them. If your app accesses them through OAuth:

- Ask only for the permissions you need and use them only for what the user expects from your app.
- Don’t sell them, don’t pass them on to third parties and don’t use them for targeted advertising.
- If the user removes your app’s access or asks you to delete their data, delete it from your systems.
- If your app stores users’ data, it must have its own privacy policy, available before authorisation.
- Whatever a user keeps private on KanpaiWiki (private entries, notes) must not be shown to other people.

## 7. Third-party content

The titles, images and other information about works belong to their respective authors, studios and publishers, as stated in KanpaiWiki’s [Terms and Conditions](https://kanpaiwiki.com/en/legal/terms). Using that material in your app is your responsibility.

You may link to images using the URLs the API returns or cache them for your app, but not copy them in bulk.

## 8. Availability and changes

- The API is provided “as is”, with no guarantee that it will always be available or free of errors.
- We may change the limits, add or withdraw features and release new versions. Breaking changes follow the [Versions](/en/guide/versions) policy and are announced in the [changelog](/en/changelog).
- We may stop offering the API, giving reasonable notice whenever possible.

## 9. Suspension

We may limit or disable an app, or block access to the API, if it breaks these terms or puts KanpaiWiki or its users at risk. If an app is disabled, its owner gets a notice on KanpaiWiki. When the situation allows, we’ll give notice beforehand so it can be fixed.

## 10. Liability

To the extent permitted by law, KanpaiWiki isn’t liable for damage arising from the use of the API, from it being unavailable or from errors in the data. You are answerable for your app to its users and to third parties.

## 11. Changes to these terms

We may update these terms. We’ll publish every relevant change on this page, with the date of the last update, and in the [changelog](/en/changelog). Continuing to use the API after a change means accepting it.

## 12. Governing law and contact

These terms are governed by Spanish law.

For questions about the API, open an issue in the [documentation repository](https://github.com/Kanpaiwiki/api-docs/issues) or write to us on [Discord](https://discord.com/invite/9WjnB3fWXu).
