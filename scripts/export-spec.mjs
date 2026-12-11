// Trae la especificación OpenAPI que genera Scramble en la API local y la
// guarda en docs/public/openapi.json, con el servidor de producción.
//
// Uso (con el entorno de desarrollo de KanpaiWiki levantado):
//   npm run spec
//   SPEC_URL=http://otra-url/docs/api.json npm run spec
//
// Se commitea junto con el cambio de la API: así la referencia publicada
// coincide con el código que se despliega y cada cambio queda en el historial.

import { mkdir, writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const SPEC_URL = process.env.SPEC_URL ?? 'http://api.kanpaiwiki.localdev/docs/api.json'
const SERVER_URL = 'https://api.kanpaiwiki.com/api/public/v1'
const OUT = resolve(dirname(fileURLToPath(import.meta.url)), '../docs/public/openapi.json')

const response = await fetch(SPEC_URL)
if (!response.ok) {
  console.error(`No se pudo leer ${SPEC_URL}: HTTP ${response.status}`)
  process.exit(1)
}

const spec = await response.json()
spec.servers = [{ url: SERVER_URL }]

// operationId = nombre de la ruta en Laravel (`public-api.v1.media.show`);
// aquí acaba en la URL de cada página de la referencia → `media-show`
for (const path of Object.values(spec.paths)) {
  for (const operation of Object.values(path)) {
    operation.operationId = operation.operationId.replace(/^public-api\.v1\./, '').replaceAll('.', '-')
  }
}

await mkdir(dirname(OUT), { recursive: true })
await writeFile(OUT, `${JSON.stringify(spec, null, 2)}\n`)

const operations = Object.values(spec.paths).reduce((n, path) => n + Object.keys(path).length, 0)
console.log(`openapi.json actualizado: ${operations} endpoints, servidor ${SERVER_URL}`)
