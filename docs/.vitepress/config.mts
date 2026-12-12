import { defineConfig } from 'vitepress'
import { useSidebar } from 'vitepress-openapi'
import spec from '../public/openapi.json' with { type: 'json' }

const REPO = 'https://github.com/Kanpaiwiki/kanpaiwiki-api-docs'

const reference = useSidebar({ spec, linkPrefix: '/referencia/' })

export default defineConfig({
  lang: 'es-ES',
  title: 'KanpaiWiki API Docs',
  description: 'Guías y referencia de la API pública de KanpaiWiki',
  cleanUrls: true,
  lastUpdated: true,

  // Dev en Docker: el Caddy de desarrollo llega con este Host
  vite: {
    server: { allowedHosts: ['docs.kanpaiwiki.localdev'] },
  },

  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
    ['meta', { name: 'theme-color', content: '#d75c77' }],
  ],

  // Título de cada página de la referencia (rutas dinámicas)
  transformPageData(pageData) {
    if (pageData.params?.pageTitle) {
      pageData.title = pageData.params.pageTitle
    }
  },

  themeConfig: {
    // Torii de la web: K oscura en modo claro, K clara en modo oscuro
    logo: { light: '/logo-light.svg', dark: '/logo-dark.svg', alt: 'KanpaiWiki' },
    siteTitle: 'KanpaiWiki API Docs',

    nav: [
      { text: 'Guía', link: '/guia/', activeMatch: '^/guia/' },
      { text: 'Referencia', link: '/referencia/', activeMatch: '^/referencia/' },
      { text: 'Apps', link: '/apps/', activeMatch: '^/apps/' },
      { text: 'Changelog', link: '/changelog' },
      { text: 'KanpaiWiki', link: 'https://kanpaiwiki.com' },
    ],

    sidebar: {
      '/guia/': [
        {
          text: 'Guía',
          items: [
            { text: 'Primeros pasos', link: '/guia/' },
            { text: 'Autenticación', link: '/guia/autenticacion' },
            { text: 'Sincronizar listas', link: '/guia/sincronizar' },
            { text: 'Límites', link: '/guia/limites' },
            { text: 'Paginación', link: '/guia/paginacion' },
            { text: 'Errores', link: '/guia/errores' },
            { text: 'Formato de los datos', link: '/guia/formato' },
            { text: 'Versiones', link: '/guia/versiones' },
          ],
        },
      ],
      '/referencia/': [
        { text: 'Referencia', items: [{ text: 'Introducción', link: '/referencia/' }] },
        ...reference.generateSidebarGroups(),
      ],
    },

    socialLinks: [
      { icon: 'github', link: 'https://github.com/Kanpaiwiki', ariaLabel: 'GitHub' },
      { icon: 'discord', link: 'https://discord.com/invite/9WjnB3fWXu', ariaLabel: 'Discord' },
      { icon: 'x', link: 'https://x.com/kanpaiwiki', ariaLabel: 'X' },
    ],

    editLink: {
      pattern: `${REPO}/edit/main/docs/:path`,
      text: 'Editar esta página en GitHub',
    },

    search: {
      provider: 'local',
      options: {
        translations: {
          button: { buttonText: 'Buscar', buttonAriaLabel: 'Buscar' },
          modal: {
            displayDetails: 'Mostrar detalles',
            resetButtonTitle: 'Borrar búsqueda',
            backButtonTitle: 'Cerrar búsqueda',
            noResultsText: 'Sin resultados para',
            footer: {
              selectText: 'seleccionar',
              navigateText: 'moverse',
              closeText: 'cerrar',
            },
          },
        },
      },
    },

    footer: {
      message: 'Documentación de la API pública de <a href="https://kanpaiwiki.com">KanpaiWiki</a> · <a href="/terminos">Términos de uso de la API</a>',
    },

    // Textos de la interfaz en español
    outline: { label: 'En esta página', level: [2, 3] },
    docFooter: { prev: 'Anterior', next: 'Siguiente' },
    lastUpdated: { text: 'Actualizado' },
    darkModeSwitchLabel: 'Tema',
    lightModeSwitchTitle: 'Cambiar a modo claro',
    darkModeSwitchTitle: 'Cambiar a modo oscuro',
    sidebarMenuLabel: 'Menú',
    returnToTopLabel: 'Volver arriba',
    externalLinkIcon: true,
    notFound: {
      title: 'Página no encontrada',
      quote: 'Esta página no existe o ha cambiado de sitio.',
      linkLabel: 'Ir al inicio',
      linkText: 'Ir al inicio',
    },
  },
})
