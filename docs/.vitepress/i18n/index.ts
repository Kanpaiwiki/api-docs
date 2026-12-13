import { useData } from 'vitepress'
import es from './es'

export type Messages = typeof es

// Idioma de VitePress (`lang`) → sus textos. Para añadir uno: copiar es.ts,
// traducirlo, añadirlo aquí y en `locales` de config.mts.
export const MESSAGES: Record<string, Messages> = {
  [es.lang]: es,
}

export const DEFAULT_MESSAGES = es

/** Textos del idioma de la página actual (para componentes del tema) */
export function useMessages() {
  const { lang } = useData()
  return () => MESSAGES[lang.value] ?? DEFAULT_MESSAGES
}
