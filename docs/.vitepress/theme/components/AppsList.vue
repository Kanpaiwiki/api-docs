<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { withBase } from 'vitepress'
import {
  siAndroid, siDiscord, siFirefoxbrowser, siGooglechrome, siIos, siLinux, siMacos, siTelegram,
} from 'simple-icons'
import apps from '../../../apps/apps.json'

type Category = 'mobile' | 'desktop' | 'web' | 'bot'

/** Una app de docs/apps/apps.json (formato en docs/apps/index.md) */
interface App {
  name: string
  description: string
  url: string
  category: Category
  platforms: string[]
  uses: string[]
  author: string
  authorUrl?: string
  icon?: string
  repo?: string
  /** Solo las que hace KanpaiWiki: salen aparte, arriba */
  official?: boolean
}

const SECTIONS: { key: Category, title: string }[] = [
  { key: 'mobile', title: 'Móvil' },
  { key: 'desktop', title: 'Escritorio' },
  { key: 'web', title: 'Webs y extensiones' },
  { key: 'bot', title: 'Bots' },
]

const USES: Record<string, string> = {
  catalog: 'catálogo',
  lists: 'listas',
  favorites: 'favoritos',
}

/**
 * Iconos de plataforma: Simple Icons (24×24). Windows y «web» van con un
 * icono genérico porque Simple Icons no incluye el logo de Windows.
 */
const PLATFORMS: Record<string, { title: string, path: string }> = {
  android: { title: 'Android', path: siAndroid.path },
  ios: { title: 'iOS', path: siIos.path },
  windows: { title: 'Windows', path: 'M3 4h18a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1Zm1 5v9h16V9H4Z' },
  macos: { title: 'macOS', path: siMacos.path },
  linux: { title: 'Linux', path: siLinux.path },
  web: { title: 'Web', path: 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm6.9 6h-2.95a15.7 15.7 0 0 0-1.38-3.56A8.03 8.03 0 0 1 18.9 8ZM12 4.04c.83 1.2 1.48 2.53 1.91 3.96h-3.82c.43-1.43 1.08-2.76 1.91-3.96ZM4.26 14a8.2 8.2 0 0 1 0-4h3.38a16.5 16.5 0 0 0 0 4H4.26Zm.82 2h2.95c.32 1.25.78 2.45 1.38 3.56A7.99 7.99 0 0 1 5.08 16Zm2.95-8H5.08a7.99 7.99 0 0 1 4.33-3.56A15.7 15.7 0 0 0 8.03 8ZM12 19.96A14.1 14.1 0 0 1 10.09 16h3.82A14.1 14.1 0 0 1 12 19.96ZM14.34 14H9.66a14.7 14.7 0 0 1 0-4h4.68a14.7 14.7 0 0 1 0 4Zm.25 5.56c.6-1.11 1.06-2.31 1.38-3.56h2.95a8.03 8.03 0 0 1-4.33 3.56ZM16.36 14a16.5 16.5 0 0 0 0-4h3.38a8.2 8.2 0 0 1 0 4h-3.38Z' },
  chrome: { title: 'Chrome', path: siGooglechrome.path },
  firefox: { title: 'Firefox', path: siFirefoxbrowser.path },
  discord: { title: 'Discord', path: siDiscord.path },
  telegram: { title: 'Telegram', path: siTelegram.path },
}

const byName = (a: App, b: App) => a.name.localeCompare(b.name, 'es')

/**
 * La lista se compila con la web, pero al abrir la página se pide la de la
 * rama main en GitHub: así una app aceptada sale sin redesplegar (GitHub
 * cachea raw unos 5 min). Si falla o no es válida, se queda la compilada.
 */
const REMOTE = 'https://raw.githubusercontent.com/Kanpaiwiki/api-docs/main/docs'
const all = ref<App[]>(apps as App[])
const remote = ref(false)

const isApp = (a: unknown): a is App => {
  const x = a as Partial<App> | null
  return !!x && typeof x.name === 'string' && typeof x.url === 'string' && typeof x.category === 'string'
    && Array.isArray(x.platforms) && Array.isArray(x.uses)
}

onMounted(async () => {
  try {
    const res = await fetch(`${REMOTE}/apps/apps.json`, { cache: 'no-cache' })
    if (!res.ok) return
    const data: unknown = await res.json()
    if (!Array.isArray(data)) return
    all.value = data.filter(isApp)
    remote.value = true
  } catch {
    // sin red o JSON roto: se queda la lista compilada
  }
})

/** Oficiales arriba; luego las de la comunidad por categoría, sin secciones vacías */
const groups = computed(() => [
  { key: 'official', title: 'Oficiales', official: true, apps: all.value.filter((a) => a.official).sort(byName) },
  ...SECTIONS.map((s) => ({
    key: s.key,
    title: s.title,
    official: false,
    apps: all.value.filter((a) => !a.official && a.category === s.key).sort(byName),
  })),
].filter((g) => g.apps.length > 0))

const firstCommunity = computed(() => groups.value.find((g) => !g.official)?.key)

/** Con la lista de GitHub, el icono también: puede no estar aún en la imagen */
const iconSrc = (app: App) => {
  if (!app.icon) return null
  return remote.value ? `${REMOTE}/public/apps/${encodeURIComponent(app.icon)}` : withBase(`/apps/${app.icon}`)
}
const usesText = (app: App) => app.uses.map((u) => USES[u] ?? u).join(', ')
</script>

<template>
  <template v-if="groups.length">
    <section v-for="group in groups" :key="group.key" class="apps-section">
      <p v-if="group.key === firstCommunity" class="apps-notice">
        Las apps de la comunidad las han hecho otras personas: KanpaiWiki no las mantiene ni responde por ellas.
      </p>
      <h2 :id="`apps-${group.key}`" class="apps-heading">{{ group.title }}</h2>

      <div class="apps-grid">
        <article v-for="app in group.apps" :key="app.url" class="app-card" :class="{ 'app-official': app.official }">
          <header class="app-head">
            <img v-if="iconSrc(app)" :src="iconSrc(app)!" alt="" class="app-icon" width="48" height="48" loading="lazy">
            <span v-else class="app-icon app-initial" aria-hidden="true">{{ app.name.charAt(0) }}</span>
            <div class="app-title">
              <span class="app-name-row">
                <a :href="app.url" target="_blank" rel="noopener noreferrer" class="app-name">{{ app.name }}</a>
                <span v-if="app.official" class="app-badge">Oficial</span>
              </span>
              <span class="app-author">
                por
                <a v-if="app.authorUrl" :href="app.authorUrl" target="_blank" rel="noopener noreferrer">{{ app.author }}</a>
                <template v-else>{{ app.author }}</template>
              </span>
            </div>
          </header>

          <p class="app-desc">{{ app.description }}</p>

          <footer class="app-foot">
            <span class="app-platforms">
              <template v-for="p in app.platforms" :key="p">
                <svg v-if="PLATFORMS[p]" class="app-platform" viewBox="0 0 24 24" role="img" :aria-label="PLATFORMS[p].title">
                  <title>{{ PLATFORMS[p].title }}</title>
                  <path :d="PLATFORMS[p].path" />
                </svg>
              </template>
            </span>
            <span v-if="app.uses.length" class="app-uses">Usa {{ usesText(app) }}</span>
            <a v-if="app.repo" :href="app.repo" target="_blank" rel="noopener noreferrer" class="app-repo">Código</a>
          </footer>
        </article>
      </div>
    </section>
  </template>

  <div v-else class="apps-empty">
    <p class="apps-empty-title">Todavía no hay apps en la lista</p>
    <p>¿Has hecho algo con la API? La tuya puede ser la primera: <a href="#anade-tu-app">añádela</a>.</p>
  </div>
</template>

<style scoped>
.apps-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 16px;
  margin: 16px 0 0;
}

.app-card {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 20px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  background: var(--vp-c-bg-soft);
}

.app-head {
  display: flex;
  align-items: center;
  gap: 12px;
}

.app-icon {
  flex: none;
  width: 48px;
  height: 48px;
  border-radius: 10px;
  object-fit: cover;
}

.app-initial {
  display: grid;
  place-items: center;
  font-size: 1.4rem;
  font-weight: 700;
  color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
}

.app-title {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.app-name {
  font-weight: 600;
  color: var(--vp-c-text-1);
  text-decoration: none;
}

.app-name:hover {
  color: var(--vp-c-brand-1);
}

.app-author {
  font-size: 0.85rem;
  color: var(--vp-c-text-2);
}

.app-desc {
  margin: 0;
  flex: 1;
  font-size: 0.92rem;
  line-height: 1.55;
  color: var(--vp-c-text-2);
}

.app-desc {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.app-foot {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px 12px;
  font-size: 0.8rem;
  color: var(--vp-c-text-3);
}

.app-platforms {
  display: inline-flex;
  gap: 8px;
}

.app-platform {
  width: 16px;
  height: 16px;
  fill: var(--vp-c-text-2);
}

.app-repo {
  margin-left: auto;
}

.apps-section .apps-heading {
  margin-top: 40px;
}

.apps-section:first-child .apps-heading {
  margin-top: 24px;
  padding-top: 0;
  border-top: none;
}

.apps-notice {
  margin: 40px 0 0;
  font-size: 0.9rem;
  color: var(--vp-c-text-2);
}

.apps-section:first-child .apps-notice {
  margin-top: 24px;
}

.apps-notice + .apps-heading {
  margin-top: 12px;
}

.app-name-row {
  display: flex;
  align-items: center;
  gap: 8px;
}

.app-badge {
  padding: 1px 8px;
  border-radius: 999px;
  font-size: 0.7rem;
  font-weight: 600;
  color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
}

.app-official {
  border-color: var(--vp-c-brand-3);
  background: linear-gradient(180deg, var(--vp-c-brand-soft), var(--vp-c-bg-soft) 70%);
}

.apps-empty {
  margin: 24px 0;
  padding: 32px 24px;
  border: 1px dashed var(--vp-c-divider);
  border-radius: 12px;
  text-align: center;
  color: var(--vp-c-text-2);
}

.apps-empty p {
  margin: 4px 0;
}

.apps-empty-title {
  font-weight: 600;
  color: var(--vp-c-text-1);
}
</style>
