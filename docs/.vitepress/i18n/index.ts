import { useData } from 'vitepress'
import es from './es'
import en from './en'

// Mismas claves en cada idioma; `openapi` es el código de vitepress-openapi
export type Messages = Omit<typeof es, 'openapi'> & { openapi: 'es' | 'en' }

// Idioma de VitePress (`lang`) → sus textos. Para añadir uno: copiar es.ts,
// traducirlo, añadirlo aquí y en `locales` de config.mts, y copiar las
// páginas en su carpeta (docs/en/…).
export const MESSAGES: Record<string, Messages> = {
  [es.lang]: es,
  [en.lang]: en,
}

export const DEFAULT_MESSAGES = es

/** Textos del idioma de la página actual (para componentes del tema) */
export function useMessages() {
  const { lang } = useData()
  return () => MESSAGES[lang.value] ?? DEFAULT_MESSAGES
}
