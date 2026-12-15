// Textos en español de la interfaz de API Docs (menú, barra lateral, buscador,
// componentes). El contenido va en las páginas .md: otro idioma = otra copia de
// las páginas en su carpeta (/ca/...) + un fichero como este.
export default {
  lang: 'es-ES',
  label: 'Español',
  title: 'KanpaiWiki API Docs',
  description: 'Guías y referencia de la API pública de KanpaiWiki',

  nav: {
    guide: 'Guía',
    reference: 'Referencia',
    apps: 'Apps',
    changelog: 'Changelog',
  },

  sidebar: {
    guide: 'Guía',
    start: 'Primeros pasos',
    auth: 'Autenticación',
    sync: 'Sincronizar listas',
    limits: 'Límites',
    pagination: 'Paginación',
    errors: 'Errores',
    format: 'Formato de los datos',
    versions: 'Versiones',
    reference: 'Referencia',
    intro: 'Introducción',
  },

  editLink: 'Editar esta página en GitHub',
  footer: 'Documentación de la API pública de <a href="https://kanpaiwiki.com">KanpaiWiki</a> · <a href="/terms">Términos de uso de la API</a>',
  outline: 'En esta página',
  docFooter: { prev: 'Anterior', next: 'Siguiente' },
  lastUpdated: 'Actualizado',
  darkModeSwitchLabel: 'Tema',
  lightModeSwitchTitle: 'Cambiar a modo claro',
  darkModeSwitchTitle: 'Cambiar a modo oscuro',
  sidebarMenuLabel: 'Menú',
  returnToTopLabel: 'Volver arriba',
  langMenuLabel: 'Cambiar idioma',
  notFound: {
    title: 'Página no encontrada',
    quote: 'Esta página no existe o ha cambiado de sitio.',
    linkLabel: 'Ir al inicio',
    linkText: 'Ir al inicio',
  },

  search: {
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

  // Código de idioma de vitepress-openapi (textos de la referencia)
  openapi: 'es' as const,

  // Componente AppsList (página /apps)
  apps: {
    sections: {
      official: 'Oficiales',
      mobile: 'Móvil',
      desktop: 'Escritorio',
      web: 'Webs y extensiones',
      bot: 'Bots',
    },
    uses: {
      catalog: 'catálogo',
      lists: 'listas',
      favorites: 'favoritos',
    },
    communityNotice: 'Las apps de la comunidad las han hecho otras personas: KanpaiWiki no las mantiene ni responde por ellas.',
    official: 'Oficial',
    by: 'por',
    usesLabel: 'Usa',
    code: 'Código',
    emptyTitle: 'Todavía no hay apps en la lista',
    emptyBefore: '¿Has hecho algo con la API? La tuya puede ser la primera:',
    emptyLink: 'añádela',
    // Ancla de la sección «Añade tu app» en esta misma página
    emptyAnchor: '#anade-tu-app',
  },
}
