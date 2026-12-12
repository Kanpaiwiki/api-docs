import type { Theme } from 'vitepress'
import DefaultTheme from 'vitepress/theme'
import { theme, useOpenapi } from 'vitepress-openapi/client'
import spec from '../../public/openapi.json'
import '@fontsource/baloo-2/latin-600.css'
import '@fontsource/baloo-2/latin-700.css'
import 'vitepress-openapi/dist/style.css'
import './style.css'
import AppsList from './components/AppsList.vue'

export default {
  extends: DefaultTheme,
  async enhanceApp(ctx) {
    useOpenapi({
      spec,
      config: {
        i18n: { locale: 'es' },
      },
    })
    theme.enhanceApp(ctx)
    ctx.app.component('AppsList', AppsList)
  },
} satisfies Theme
