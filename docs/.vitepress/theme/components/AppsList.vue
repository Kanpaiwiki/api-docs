<script setup lang="ts">
import { computed } from 'vue'
import { withBase } from 'vitepress'
import apps from '../../../apps/apps.json'

/** Una app de docs/apps/apps.json (formato en docs/apps/index.md) */
interface App {
  name: string
  description: string
  url: string
  platforms: string[]
  uses: string[]
  author: string
  authorUrl?: string
  icon?: string
  repo?: string
}

const USES: Record<string, string> = {
  catalog: 'Catálogo',
  lists: 'Listas',
  favorites: 'Favoritos',
}

const PLATFORMS: Record<string, string> = {
  web: 'Web',
  android: 'Android',
  ios: 'iOS',
  windows: 'Windows',
  macos: 'macOS',
  linux: 'Linux',
  extension: 'Extensión',
  bot: 'Bot',
}

const list = computed(() =>
  [...(apps as App[])].sort((a, b) => a.name.localeCompare(b.name, 'es')),
)

const iconSrc = (app: App) => app.icon ? withBase(`/apps/${app.icon}`) : null
</script>

<template>
  <div v-if="list.length" class="apps-grid">
    <article v-for="app in list" :key="app.url" class="app-card">
      <header class="app-head">
        <img v-if="iconSrc(app)" :src="iconSrc(app)!" :alt="''" class="app-icon" width="48" height="48" loading="lazy">
        <span v-else class="app-icon app-initial" aria-hidden="true">{{ app.name.charAt(0) }}</span>
        <div class="app-title">
          <a :href="app.url" target="_blank" rel="noopener noreferrer" class="app-name">{{ app.name }}</a>
          <span class="app-author">
            por
            <a v-if="app.authorUrl" :href="app.authorUrl" target="_blank" rel="noopener noreferrer">{{ app.author }}</a>
            <template v-else>{{ app.author }}</template>
          </span>
        </div>
      </header>

      <p class="app-desc">{{ app.description }}</p>

      <footer class="app-tags">
        <span v-for="p in app.platforms" :key="p" class="app-tag">{{ PLATFORMS[p] ?? p }}</span>
        <span v-for="u in app.uses" :key="u" class="app-tag app-tag-use">{{ USES[u] ?? u }}</span>
        <a v-if="app.repo" :href="app.repo" target="_blank" rel="noopener noreferrer" class="app-repo">Código</a>
      </footer>
    </article>
  </div>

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
  margin: 24px 0;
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

.app-tags {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
}

.app-tag {
  padding: 2px 10px;
  border-radius: 999px;
  font-size: 0.75rem;
  color: var(--vp-c-text-2);
  background: var(--vp-c-default-soft);
}

.app-tag-use {
  color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
}

.app-repo {
  margin-left: auto;
  font-size: 0.8rem;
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
