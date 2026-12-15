import { usePaths } from 'vitepress-openapi'
import spec from '../../public/openapi.json' with { type: 'json' }

// Una página por endpoint: /en/reference/{operationId}
export default {
  paths() {
    return usePaths({ spec })
      .getPathsByVerbs()
      .map(({ operationId, summary }) => ({
        params: { operationId, pageTitle: summary },
      }))
  },
}
