---
title: Apps
description: Webs, apps y bots que usan la API pública de KanpaiWiki
aside: false
---

# Apps

Webs, apps, extensiones y bots que usan la API pública de KanpaiWiki.

<AppsList />

## Añade tu app

La lista vive en el [repositorio de esta documentación](https://github.com/Kanpaiwiki/kanpaiwiki-api-docs). Para añadir la tuya, abre un pull request que añada una entrada a [`docs/apps/apps.json`](https://github.com/Kanpaiwiki/kanpaiwiki-api-docs/blob/main/docs/apps/apps.json):

```json
{
  "name": "Mi lector",
  "description": "Lector de manga que apunta por dónde vas en tu lista de KanpaiWiki.",
  "url": "https://milector.example",
  "category": "mobile",
  "platforms": ["android", "ios"],
  "uses": ["catalog", "lists"],
  "author": "Tu nombre o usuario",
  "authorUrl": "https://kanpaiwiki.com/user/tu-usuario",
  "repo": "https://github.com/tu-usuario/mi-lector",
  "icon": "mi-lector.png"
}
```

| Campo | Obligatorio | Valores |
|-------|-------------|---------|
| `name` | Sí | Nombre de la app |
| `description` | Sí | Una o dos frases, en español, sin superlativos |
| `url` | Sí | Dónde se usa o se descarga |
| `category` | Sí | Sección donde sale: `mobile` (móvil), `desktop` (escritorio), `web` (webs y extensiones) o `bot` |
| `platforms` | Sí | Dónde funciona: `android`, `ios`, `windows`, `macos`, `linux`, `web`, `chrome`, `firefox`, `discord`, `telegram` |
| `uses` | Sí | Qué usa de la API: `catalog`, `lists`, `favorites` |
| `author` | Sí | Tu nombre o usuario |
| `authorUrl` | No | Tu perfil de KanpaiWiki, GitHub o web |
| `repo` | No | Código fuente, si es abierto |
| `icon` | No | Archivo cuadrado PNG o WebP (mínimo 96 × 96 px, máximo 100 KB) en `docs/public/apps/`, dentro del mismo pull request |

Revisamos cada propuesta antes de aceptarla. Para entrar en la lista, la app tiene que:

- Funcionar y usar de verdad la API pública.
- Cumplir los [términos de uso de la API](/terminos).
- No llamarse ni presentarse como una app oficial de KanpaiWiki. La sección «Oficiales» (campo `official`) es solo para las que hace el propio KanpaiWiki.

Si una app deja de funcionar o incumple los términos, la quitamos de la lista.
