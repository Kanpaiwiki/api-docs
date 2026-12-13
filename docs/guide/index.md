# Primeros pasos

La API pública de KanpaiWiki da acceso de solo lectura al catálogo (obras, personajes, personas, compañías y calendario de emisión) y a los perfiles y listas públicas de los usuarios. Con permiso de cada usuario, tu app también puede leer y cambiar su lista y sus favoritos (ver [Autenticación](./authentication)).

- **URL base:** `https://api.kanpaiwiki.com/api/public/v1`
- **Formato:** JSON, REST, `GET` con parámetros en la URL.
- **Sin registro:** el catálogo se puede leer sin token ni cuenta, con un [límite](./limits) por IP.

## Tu primera petición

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

Toda respuesta correcta trae los datos en `data`; los listados añaden `meta` para [paginar](./pagination). Los fallos devuelven un objeto [`error`](./errors).

## Desde JavaScript

La API admite CORS desde cualquier origen, así que se puede llamar directamente desde el navegador:

```js
const res = await fetch('https://api.kanpaiwiki.com/api/public/v1/media/350?include=studios,characters')
const { data } = await res.json()

console.log(data.title.romaji, data.studios.map((s) => s.name.romaji))
```

## Qué hay disponible

| Endpoint | Para qué |
|----------|----------|
| [`GET /media`](/reference/media-index) | Buscar y listar obras, con filtros por tipo, formato, estado, temporada, año, género, país y origen |
| [`GET /media/{id}`](/reference/media-show) | Ficha de una obra; con `include` añade estudios, personajes, staff, relaciones… |
| [`GET /media/lookup`](/reference/media-lookup) | Emparejar por id de AniList o MyAnimeList |
| [`GET /characters`](/reference/characters-index), [`/people`](/reference/people-index), [`/companies`](/reference/companies-index) | Personajes, personas y compañías |
| [`GET /schedule`](/reference/schedule) | Próximas emisiones de episodios |
| [`GET /users/{username}`](/reference/users-show) | Perfil público y [su lista](/reference/users-list) |

La [referencia](/reference/) detalla cada parámetro y la forma exacta de cada respuesta.

## Ten en cuenta

- Solo se expone contenido publicado. El contenido adulto no aparece salvo con el token de un usuario que lo tenga activado (ver [Autenticación](./authentication)).
- De momento no se incluyen sinopsis, biografías ni descripciones.
- Enlaza a la ficha de KanpaiWiki cuando muestres sus datos: cada objeto trae su `url`.
- Usar la API implica aceptar sus [términos de uso](/terms).

¿Has hecho algo con la API? [Añádelo a la lista de apps](/apps/#anade-tu-app).
