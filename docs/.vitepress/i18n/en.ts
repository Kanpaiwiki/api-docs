// Textos en inglés (británico) de la interfaz de API Docs; mismas claves que
// es.ts. Las páginas en inglés van en docs/en/.
import type { Messages } from './index'

export default {
  lang: 'en-GB',
  label: 'English',
  title: 'KanpaiWiki API Docs',
  description: 'Guides and reference for the KanpaiWiki public API',

  nav: {
    guide: 'Guide',
    reference: 'Reference',
    apps: 'Apps',
    changelog: 'Changelog',
  },

  sidebar: {
    guide: 'Guide',
    start: 'Getting started',
    auth: 'Authentication',
    sync: 'Syncing lists',
    limits: 'Limits',
    pagination: 'Pagination',
    errors: 'Errors',
    format: 'Data format',
    versions: 'Versions',
    reference: 'Reference',
    intro: 'Introduction',
  },

  editLink: 'Edit this page on GitHub',
  footer: 'Documentation for the <a href="https://kanpaiwiki.com">KanpaiWiki</a> public API · <a href="/en/terms">API terms of use</a>',
  outline: 'On this page',
  docFooter: { prev: 'Previous', next: 'Next' },
  lastUpdated: 'Updated',
  darkModeSwitchLabel: 'Theme',
  lightModeSwitchTitle: 'Switch to light mode',
  darkModeSwitchTitle: 'Switch to dark mode',
  sidebarMenuLabel: 'Menu',
  returnToTopLabel: 'Back to top',
  langMenuLabel: 'Change language',
  notFound: {
    title: 'Page not found',
    quote: 'This page doesn’t exist or has moved.',
    linkLabel: 'Go to the home page',
    linkText: 'Go to the home page',
  },

  search: {
    button: { buttonText: 'Search', buttonAriaLabel: 'Search' },
    modal: {
      displayDetails: 'Show details',
      resetButtonTitle: 'Clear search',
      backButtonTitle: 'Close search',
      noResultsText: 'No results for',
      footer: {
        selectText: 'select',
        navigateText: 'navigate',
        closeText: 'close',
      },
    },
  },

  // Código de idioma de vitepress-openapi (textos de la referencia)
  openapi: 'en' as const,

  // Componente AppsList (página /apps)
  apps: {
    sections: {
      official: 'Official',
      mobile: 'Mobile',
      desktop: 'Desktop',
      web: 'Websites and extensions',
      bot: 'Bots',
    },
    uses: {
      catalog: 'catalogue',
      lists: 'lists',
      favorites: 'favourites',
    },
    communityNotice: 'Community apps are made by other people: KanpaiWiki doesn’t maintain them or vouch for them.',
    official: 'Official',
    by: 'by',
    usesLabel: 'Uses',
    code: 'Code',
    emptyTitle: 'No apps on the list yet',
    emptyBefore: 'Built something with the API? Yours could be the first:',
    emptyLink: 'add it',
    emptyAnchor: '#add-your-app',
  },
} satisfies Messages
