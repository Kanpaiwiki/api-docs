---
title: Términos de uso de la API
description: Condiciones para usar la API pública de KanpaiWiki
---

# Términos de uso de la API

_Última actualización: 12 de diciembre de 2026_

Estos términos regulan el uso de la API pública de KanpaiWiki (`https://api.kanpaiwiki.com/api/public/…`) y de los datos que devuelve. Se suman a los [Términos y Condiciones de Uso](https://kanpaiwiki.com/legal/terminos) y a la [Política de Privacidad](https://kanpaiwiki.com/legal/privacidad) de KanpaiWiki.

Al hacer peticiones a la API o registrar una app, aceptas estos términos. Si no estás de acuerdo, no uses la API.

## 1. Qué es la API

Una forma de que webs, apps y bots de terceros lean el catálogo de KanpaiWiki y, con permiso de cada usuario, lean y cambien su lista y sus favoritos. Es gratuita y no tiene garantía de servicio (ver el [apartado 8](#_8-disponibilidad-y-cambios)).

## 2. Tu app y tus credenciales

- Eres responsable de lo que haga tu app y de todas las peticiones hechas con tus credenciales.
- Guarda en secreto el secreto de cliente y los tokens. No los publiques en repositorios ni los metas en apps que se ejecutan en el dispositivo o el navegador: para eso están las apps sin servidor, con PKCE (ver [Autenticación](/guia/autenticacion)).
- Si crees que se han filtrado, regenera el secreto o borra la app desde **Ajustes → Desarrollador**.
- El nombre, la descripción y la web de tu app deben ser veraces: es lo que verán los usuarios antes de darle acceso.

## 3. Usos permitidos

Puedes usar la API para crear webs, apps, extensiones o bots, también comerciales, que muestren el catálogo, ayuden a los usuarios a llevar su lista o se integren con otras herramientas, siempre que cumplas estos términos.

## 4. Usos no permitidos

No está permitido:

- **Descargar el catálogo de forma masiva** o sistemática para copiarlo, crear una réplica de KanpaiWiki o un servicio que la sustituya, o redistribuir la base de datos, para cualquier fin.
- **Vender o revender** el acceso a la API o los datos obtenidos de ella.
- **Saltarse los [límites](/guia/limites)**, por ejemplo repartiendo las peticiones entre varias apps, cuentas o IPs.
- **Hacerse pasar por KanpaiWiki**: usar su nombre o su logo de forma que parezca una app oficial o respaldada por nosotros.
- Usar los datos de los usuarios para algo distinto de lo que han autorizado (ver el [apartado 6](#_6-datos-de-los-usuarios)).
- Usar la API para enviar spam, acosar a otros usuarios, eludir la moderación o perjudicar el funcionamiento de KanpaiWiki.
- Incumplir la ley o los derechos de terceros.

## 5. Atribución

Cuando muestres datos de KanpaiWiki, indícalo de forma visible, por ejemplo con «Datos de KanpaiWiki» y un enlace a [kanpaiwiki.com](https://kanpaiwiki.com) o al campo `url` de cada ficha.

Puedes usar el nombre «KanpaiWiki» para decir que tu app la usa («para KanpaiWiki», «compatible con KanpaiWiki»), pero no como nombre de tu app ni de forma que parezca oficial.

## 6. Datos de los usuarios

Las listas, los favoritos y el perfil de cada usuario son suyos. Si tu app accede a ellos con OAuth:

- Pide solo los permisos que necesites y úsalos solo para lo que el usuario espera de tu app.
- No los vendas, no los cedas a terceros y no los uses para publicidad dirigida.
- Si el usuario le quita el acceso a tu app o te pide que borres sus datos, bórralos de tus sistemas.
- Si tu app guarda datos de los usuarios, debe tener su propia política de privacidad, accesible antes de autorizar.
- Lo que un usuario tiene como privado en KanpaiWiki (entradas privadas, notas) no se puede mostrar a otras personas.

## 7. Contenido de terceros

Los títulos, imágenes y demás información de las obras pertenecen a sus respectivos autores, estudios y editoriales, como se indica en los [Términos y Condiciones](https://kanpaiwiki.com/legal/terminos) de KanpaiWiki. Usar ese material en tu app es tu responsabilidad.

Puedes enlazar las imágenes con las URL que devuelve la API o guardarlas en caché para tu app, pero no copiarlas en bloque.

## 8. Disponibilidad y cambios

- La API se ofrece «tal cual», sin garantía de que esté siempre disponible ni libre de errores.
- Podemos cambiar los límites, añadir o retirar funciones y sacar versiones nuevas. Los cambios incompatibles siguen la política de [Versiones](/guia/versiones) y se anuncian en el [changelog](/changelog).
- Podemos dejar de ofrecer la API, avisando con antelación razonable siempre que sea posible.

## 9. Suspensión

Podemos limitar o desactivar una app, o bloquear el acceso a la API, si incumple estos términos o pone en riesgo a KanpaiWiki o a sus usuarios. Si una app se desactiva, su dueño recibe un aviso en KanpaiWiki. Cuando la situación lo permita, avisaremos antes para que se pueda corregir.

## 10. Responsabilidad

En la medida permitida por la ley, KanpaiWiki no responde de los daños derivados del uso de la API, de su falta de disponibilidad ni de los errores en los datos. Tú respondes de tu app frente a sus usuarios y frente a terceros.

## 11. Cambios en estos términos

Podemos actualizar estos términos. Publicaremos cada cambio relevante en esta página, con la fecha de última actualización, y en el [changelog](/changelog). Seguir usando la API después de un cambio implica aceptarlo.

## 12. Legislación y contacto

Estos términos se rigen por la legislación española.

Para dudas sobre la API, abre una incidencia en el [repositorio de la documentación](https://github.com/Kanpaiwiki/kanpaiwiki-api-docs/issues) o escríbenos en [Discord](https://discord.com/invite/9WjnB3fWXu).
