# KanpaiWiki — API Docs

Documentación de la API pública de [KanpaiWiki](https://kanpaiwiki.com): guías, referencia de endpoints y changelog.

**Web:** https://docs.kanpaiwiki.com

## ¿Has encontrado un fallo?

- **En la API** (un endpoint devuelve algo incorrecto, falta un campo, un error inesperado): abre un *issue* con la petición que hiciste y la respuesta.
- **En la documentación** (algo mal explicado, un enlace roto, una errata): abre un *issue* o, mejor, un *pull request* con la corrección. Cada página tiene un enlace «Editar esta página en GitHub».
- **Peticiones** de endpoints o campos nuevos: abre un *issue* contando para qué lo necesitas.

## Estructura

```
docs/
├── index.md                 Portada
├── guia/                    Guías escritas a mano (markdown)
├── referencia/
│   ├── index.md             Introducción a la referencia
│   └── [operationId].md     Una página por endpoint, generada desde openapi.json
├── changelog.md
└── public/openapi.json      Especificación OpenAPI de la API (generada)
```

La referencia se genera con [vitepress-openapi](https://github.com/enzonotario/vitepress-openapi) a partir de `docs/public/openapi.json`. Ese fichero no se edita a mano: lo exporta la API (ver abajo).

## Desarrollo

Requiere Node 22.

```bash
npm install
npm run docs:dev      # servidor local con recarga
npm run docs:build    # web estática en docs/.vitepress/dist
```

### Actualizar la especificación

Con el entorno de desarrollo de KanpaiWiki levantado:

```bash
npm run spec
```

Descarga la especificación que genera la API (Scramble) desde `http://api.kanpaiwiki.localdev/docs/api.json` (o `SPEC_URL`), la deja apuntando al servidor de producción y la guarda en `docs/public/openapi.json`. Se commitea junto con el cambio de la API, para que la referencia publicada coincida con lo desplegado.

## Despliegue

- `Dockerfile`: desarrollo (`vitepress dev` en el puerto 5173, con el código montado como volumen).
- `Dockerfile.prod`: compila la web y la sirve con `vitepress preview` en el puerto 4173.

En los dos casos, el proxy de KanpaiWiki la publica en su dominio (`docs.kanpaiwiki.com`).
