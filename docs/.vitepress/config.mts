import { defineConfig } from 'vitepress'
import { useSidebar } from 'vitepress-openapi'
import spec from '../public/openapi.json' with { type: 'json' }
import es from './i18n/es'
import en from './i18n/en'
import type { Messages } from './i18n/index'

const REPO = 'https://github.com/Kanpaiwiki/api-docs'

/**
 * Lo que cambia por idioma: textos de la interfaz, menú y barra lateral.
 * `prefix` es la carpeta del idioma ('' para el español, en la raíz).
 */
function locale(m: Messages, prefix = '') {
  const reference = useSidebar({ spec, linkPrefix: `${prefix}/reference/` })

  return {
    label: m.label,
    lang: m.lang,
    title: m.title,
    description: m.description,
    themeConfig: {
      siteTitle: m.title,
      nav: [
        { text: m.nav.guide, link: `${prefix}/guide/`, activeMatch: `^${prefix}/guide/` },
        { text: m.nav.reference, link: `${prefix}/reference/`, activeMatch: `^${prefix}/reference/` },
        { text: m.nav.apps, link: `${prefix}/apps/`, activeMatch: `^${prefix}/apps/` },
        { text: m.nav.changelog, link: `${prefix}/changelog` },
        { text: 'KanpaiWiki', link: 'https://kanpaiwiki.com' },
      ],

      sidebar: {
        [`${prefix}/guide/`]: [
          {
            text: m.sidebar.guide,
            items: [
              { text: m.sidebar.start, link: `${prefix}/guide/` },
              { text: m.sidebar.auth, link: `${prefix}/guide/authentication` },
              { text: m.sidebar.sync, link: `${prefix}/guide/sync` },
              { text: m.sidebar.limits, link: `${prefix}/guide/limits` },
              { text: m.sidebar.pagination, link: `${prefix}/guide/pagination` },
              { text: m.sidebar.errors, link: `${prefix}/guide/errors` },
              { text: m.sidebar.format, link: `${prefix}/guide/format` },
              { text: m.sidebar.versions, link: `${prefix}/guide/versions` },
            ],
          },
        ],
        // Los grupos de endpoints salen de la spec (en el idioma de la API)
        [`${prefix}/reference/`]: [
          { text: m.sidebar.reference, items: [{ text: m.sidebar.intro, link: `${prefix}/reference/` }] },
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
  // Idiomas: el español en la raíz y cada otro en su carpeta (docs/en/…)
  locales: {
    root: locale(es),
    en: locale(en, '/en'),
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
          en: { translations: en.search },
        },
      },
    },

    externalLinkIcon: true,
  },
})
