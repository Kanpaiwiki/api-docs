# Versiones

La versión va en la URL: `/api/public/v1`.

## Qué no rompe `v1`

Dentro de una misma versión solo se hacen cambios compatibles:

- Añadir endpoints, parámetros opcionales o valores de `include`.
- Añadir campos a las respuestas.
- Añadir valores nuevos a los campos de texto fijo (`format`, `genres`…).
- Añadir códigos de error.

Programa tu app para que ignore los campos que no conozca y no falle con valores nuevos.

## Cambios incompatibles

Quitar o renombrar campos, cambiar su tipo o su significado irá en una versión nueva (`v2`). La anterior se mantendrá durante un periodo anunciado, con las cabeceras `Deprecation` y `Sunset` en sus respuestas y aviso en el [changelog](/changelog).
