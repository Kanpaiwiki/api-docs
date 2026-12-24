# Desarrollo de la documentación de la API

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

## Ponerla en marcha

Requiere Node 22.

```bash
npm install
npm run docs:dev      # servidor local con recarga
npm run docs:build    # web estática en docs/.vitepress/dist
```

## Actualizar la especificación

Con el entorno de desarrollo de KanpaiWiki levantado:

```bash
npm run spec
```

Descarga la especificación que genera la API (Scramble) desde `http://api.kanpaiwiki.localdev/docs/api.json` (o `SPEC_URL`), la deja apuntando al servidor de producción y la guarda en `docs/public/openapi.json`. Se commitea junto con el cambio de la API, para que la referencia publicada coincida con lo desplegado.

## Despliegue

- `Dockerfile`: desarrollo (`vitepress dev` en el puerto 5173, con el código montado como volumen).
- `Dockerfile.prod`: compila la web y la sirve con `vitepress preview` en el puerto 4173.

En los dos casos, el proxy de KanpaiWiki la publica en su dominio (`docs.kanpaiwiki.com`).
