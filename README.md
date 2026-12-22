<p align="center">
  <a href="https://docs.kanpaiwiki.com">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="docs/public/logo-dark.svg">
      <img src="docs/public/logo-light.svg" alt="KanpaiWiki" height="72">
    </picture>
  </a>
</p>

<h1 align="center">API de KanpaiWiki</h1>

<p align="center">
  Anime, manga, series y películas asiáticas en JSON, para tus webs, apps y bots.<br>
  <a href="https://docs.kanpaiwiki.com"><strong>docs.kanpaiwiki.com</strong></a>
  · <a href="https://docs.kanpaiwiki.com/en/">English</a>
  · <a href="https://kanpaiwiki.com">kanpaiwiki.com</a>
</p>

---

[KanpaiWiki](https://kanpaiwiki.com) es una wiki comunitaria de anime, manga y contenido asiático. Su API pública da acceso al catálogo (obras, personajes, personas, compañías…) sin registro y, con OAuth2, a las listas de cada usuario. Este repositorio es su documentación.

## Qué hay en la documentación

- **[Guía](https://docs.kanpaiwiki.com/guide/)**: primeros pasos, autenticación, sincronizar listas, límites, paginación, errores, formato de los datos y versiones.
- **[Referencia](https://docs.kanpaiwiki.com/reference/)**: cada endpoint con sus parámetros, respuestas y ejemplos.
- **[Apps](https://docs.kanpaiwiki.com/apps/)**: webs, apps y bots que ya usan la API. ¿Has hecho una? Añádela con un *pull request* a [`docs/apps/apps.json`](docs/apps/apps.json).
- **[Changelog](https://docs.kanpaiwiki.com/changelog)**: qué ha cambiado en cada versión.
- **[Términos de uso](https://docs.kanpaiwiki.com/terms)**.

## ¿Has encontrado un fallo o echas algo en falta?

- **En la API** (un endpoint devuelve algo incorrecto, falta un campo, un error inesperado): abre un [*issue*](https://github.com/Kanpaiwiki/api-docs/issues) con la petición que hiciste y la respuesta.
- **En la documentación** (algo mal explicado, un enlace roto, una errata): abre un *issue* o, mejor, un *pull request* con la corrección. Cada página tiene un enlace «Editar esta página en GitHub».
- **Endpoints o campos nuevos**: abre un *issue* contando para qué lo necesitas.

Para dudas o charlar con otros desarrolladores, en el [Discord de KanpaiWiki](https://discord.com/invite/9WjnB3fWXu).

---

## Para trabajar en este repositorio

La web está hecha con [VitePress](https://vitepress.dev), en español (raíz) e inglés (`docs/en/`).

```
docs/
├── index.md                 Portada
├── guide/                   Guías escritas a mano (markdown)
├── reference/
│   ├── index.md             Introducción a la referencia
│   └── [operationId].md     Una página por endpoint, generada desde openapi.json
├── apps/apps.json           Lista de apps que usan la API
├── changelog.md
├── terms.md
├── en/                      Lo mismo, en inglés
└── public/openapi.json      Especificación OpenAPI de la API (generada)
```

La referencia se genera con [vitepress-openapi](https://github.com/enzonotario/vitepress-openapi) a partir de `docs/public/openapi.json`. Ese fichero no se edita a mano: lo exporta la API (ver abajo).

### Desarrollo

Requiere Node 22.

```bash
npm install
npm run docs:dev      # servidor local con recarga
npm run docs:build    # web estática en docs/.vitepress/dist
```

#### Actualizar la especificación

Con el entorno de desarrollo de KanpaiWiki levantado:

```bash
npm run spec
```

Descarga la especificación que genera la API (Scramble) desde `http://api.kanpaiwiki.localdev/docs/api.json` (o `SPEC_URL`), la deja apuntando al servidor de producción y la guarda en `docs/public/openapi.json`. Se commitea junto con el cambio de la API, para que la referencia publicada coincida con lo desplegado.

### Despliegue

- `Dockerfile`: desarrollo (`vitepress dev` en el puerto 5173, con el código montado como volumen).
- `Dockerfile.prod`: compila la web y la sirve con `vitepress preview` en el puerto 4173.

En los dos casos, el proxy de KanpaiWiki la publica en su dominio (`docs.kanpaiwiki.com`).

## Licencia

El contenido y el código de este repositorio están bajo [CC BY 4.0](LICENSE): se pueden copiar y adaptar citando a KanpaiWiki. Los nombres y el logo de KanpaiWiki no entran en la licencia.
