import { defineConfig } from 'vitepress'
import { useSidebar } from 'vitepress-openapi'
import spec from '../public/openapi.json' with { type: 'json' }
import es from './i18n/es'
import type { Messages } from './i18n/index'

const REPO = 'https://github.com/Kanpaiwiki/api-docs'

const reference = useSidebar({ spec, linkPrefix: '/referencia/' })

/**
 * Lo que cambia por idioma: textos de la interfaz, menú y barra lateral.
 * `prefix` es la carpeta del idioma ('' para el español, en la raíz).
 */
function locale(m: Messages, prefix = '') {
  return {
    label: m.label,
    lang: m.lang,
    title: m.title,
    description: m.description,
    themeConfig: {
      siteTitle: m.title,
      nav: [
        { text: m.nav.guide, link: `${prefix}/guia/`, activeMatch: `^${prefix}/guia/` },
        { text: m.nav.reference, link: `${prefix}/referencia/`, activeMatch: `^${prefix}/referencia/` },
        { text: m.nav.apps, link: `${prefix}/apps/`, activeMatch: `^${prefix}/apps/` },
        { text: m.nav.changelog, link: `${prefix}/changelog` },
        { text: 'KanpaiWiki', link: 'https://kanpaiwiki.com' },
      ],

      sidebar: {
        [`${prefix}/guia/`]: [
          {
            text: m.sidebar.guide,
            items: [
              { text: m.sidebar.start, link: `${prefix}/guia/` },
              { text: m.sidebar.auth, link: `${prefix}/guia/autenticacion` },
              { text: m.sidebar.sync, link: `${prefix}/guia/sincronizar` },
              { text: m.sidebar.limits, link: `${prefix}/guia/limites` },
              { text: m.sidebar.pagination, link: `${prefix}/guia/paginacion` },
              { text: m.sidebar.errors, link: `${prefix}/guia/errores` },
              { text: m.sidebar.format, link: `${prefix}/guia/formato` },
              { text: m.sidebar.versions, link: `${prefix}/guia/versiones` },
            ],
          },
        ],
        // Los grupos de endpoints salen de la spec (en el idioma de la API)
        [`${prefix}/referencia/`]: [
          { text: m.sidebar.reference, items: [{ text: m.sidebar.intro, link: `${prefix}/referencia/` }] },
          ...reference.generateSidebarGroups(),
        ],
      },

      editLink: {
        pattern: `${REPO}/edit/main/docs/:path`,
        text: m.editLink,
      },

      footer: { message: m.footer },

      outline: { label: m.outline, level: [2, 3] as [number, number] },
      docFooter: m.docFooter,
      lastUpdated: { text: m.lastUpdated },
      darkModeSwitchLabel: m.darkModeSwitchLabel,
      lightModeSwitchTitle: m.lightModeSwitchTitle,
      darkModeSwitchTitle: m.darkModeSwitchTitle,
      sidebarMenuLabel: m.sidebarMenuLabel,
      returnToTopLabel: m.returnToTopLabel,
      langMenuLabel: m.langMenuLabel,
      notFound: m.notFound,
    },
  }
}

export default defineConfig({
  // Idiomas: el español en la raíz; otro irá con su carpeta (ca: locale(ca, '/ca'))
  locales: {
    root: locale(es),
  },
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

  // Común a todos los idiomas; lo traducible va en locale()
  themeConfig: {
    // Torii de la web: K oscura en modo claro, K clara en modo oscuro
    logo: { light: '/logo-light.svg', dark: '/logo-dark.svg', alt: 'KanpaiWiki' },

    socialLinks: [
      { icon: 'github', link: 'https://github.com/Kanpaiwiki', ariaLabel: 'GitHub' },
      { icon: 'discord', link: 'https://discord.com/invite/9WjnB3fWXu', ariaLabel: 'Discord' },
      { icon: 'x', link: 'https://x.com/kanpaiwiki', ariaLabel: 'X' },
    ],

    search: {
      provider: 'local',
      options: {
        // Por idioma, con la misma clave que en `locales`
        locales: {
          root: { translations: es.search },
        },
      },
    },

    externalLinkIcon: true,
  },
})
