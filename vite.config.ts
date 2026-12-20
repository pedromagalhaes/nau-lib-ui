import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
  build: {
    lib: {
      entry: fileURLToPath(new URL('./src/index.ts', import.meta.url)),
      formats: ['es'],
      fileName: 'index',
      cssFileName: 'components',
    },
    // The app provides both: a second copy of either would split reactivity or theme state.
    rollupOptions: { external: ['vue', '@pedromagalhaes/nau-lib-core'] },
  },
})
