# Límites

Cada petición cuenta para un límite por minuto que depende de cómo te [identifiques](./autenticacion):

| Nivel | Límite |
|-------|--------|
| Anónimo | 30 peticiones/min por IP |
| App registrada (`X-Client-Id` o token de app) | 90 peticiones/min por app |
| Token de usuario | 90 peticiones/min por token |

## Cabeceras

Todas las respuestas indican cuánto te queda:

```http
X-RateLimit-Limit: 30
X-RateLimit-Remaining: 29
```

## Al pasarte

La API responde `429` con la cabecera `Retry-After` (segundos que hay que esperar):

```json
{ "error": { "code": "rate_limited", "message": "Demasiadas peticiones. Espera antes de reintentar." } }
```

## Buenas prácticas

- **Guarda en caché** lo que no cambia a menudo (fichas, personajes): no lo pidas en cada visita.
- **Pide lo justo:** usa `include` solo para lo que vayas a mostrar y `limit` acorde a tu interfaz.
- **Agrupa:** para emparejar una biblioteca, usa [`/media/lookup`](/referencia/media-lookup) con hasta 50 ids por petición en vez de una petición por obra.
- **Respeta `Retry-After`** antes de reintentar, sin bucles de reintentos inmediatos.

Un uso abusivo puede llevar a cortar el acceso de una IP o una app.
