---
title: Apps
description: Webs, apps y bots que usan la API pública de KanpaiWiki
aside: false
---

# Apps

Webs, apps, extensiones y bots que usan la API pública de KanpaiWiki. Los han hecho otras personas: KanpaiWiki no los mantiene ni responde por ellos.

<AppsList />

## Añade tu app

La lista vive en el [repositorio de esta documentación](https://github.com/Kanpaiwiki/kanpaiwiki-api-docs). Para añadir la tuya, abre un pull request que añada una entrada a [`docs/apps/apps.json`](https://github.com/Kanpaiwiki/kanpaiwiki-api-docs/blob/main/docs/apps/apps.json):

```json
{
  "name": "Mi lector",
  "description": "Lector de manga que apunta por dónde vas en tu lista de KanpaiWiki.",
  "url": "https://milector.example",
  "platforms": ["web", "android"],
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
| `platforms` | Sí | `web`, `android`, `ios`, `windows`, `macos`, `linux`, `extension`, `bot` |
| `uses` | Sí | Qué usa de la API: `catalog`, `lists`, `favorites` |
| `author` | Sí | Tu nombre o usuario |
| `authorUrl` | No | Tu perfil de KanpaiWiki, GitHub o web |
| `repo` | No | Código fuente, si es abierto |
| `icon` | No | Archivo cuadrado PNG o WebP (mínimo 96 × 96 px, máximo 100 KB) en `docs/public/apps/`, dentro del mismo pull request |

Revisamos cada propuesta antes de aceptarla. Para entrar en la lista, la app tiene que:

- Funcionar y usar de verdad la API pública.
- Cumplir los [términos de uso de la API](/terminos).
- No llamarse ni presentarse como una app oficial de KanpaiWiki.

Si una app deja de funcionar o incumple los términos, la quitamos de la lista.
