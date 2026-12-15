import type { Theme } from 'vitepress'
import { useData } from 'vitepress'
import DefaultTheme from 'vitepress/theme'
import { watchEffect } from 'vue'
import { theme, useOpenapi, useTheme } from 'vitepress-openapi/client'
import spec from '../../public/openapi.json'
import '@fontsource/baloo-2/latin-600.css'
import '@fontsource/baloo-2/latin-700.css'
import 'vitepress-openapi/dist/style.css'
import './style.css'
import AppsList from './components/AppsList.vue'
import { DEFAULT_MESSAGES, MESSAGES } from '../i18n'

export default {
  extends: DefaultTheme,
  // Los textos fijos de la referencia («Parameters», «Response»…) en el
  // idioma de la página
  setup() {
    const { lang } = useData()
    watchEffect(() => {
      useTheme().setI18nConfig({ locale: (MESSAGES[lang.value] ?? DEFAULT_MESSAGES).openapi })
    })
  },
  async enhanceApp(ctx) {
    useOpenapi({
      spec,
      config: {
        i18n: { locale: DEFAULT_MESSAGES.openapi },
      },
    })
    theme.enhanceApp(ctx)
    ctx.app.component('AppsList', AppsList)
  },
} satisfies Theme
