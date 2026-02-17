import { resolve } from 'node:path'
import vue from '@vitejs/plugin-vue'
import { glob } from 'glob'
import { defineConfig } from 'vite'
import dts from 'vite-plugin-dts'
import tailwindcss from '@tailwindcss/vite'

const isLib = process.env.BUILD_MODE === 'lib'

export default defineConfig({
  plugins: [
    vue(),
    tailwindcss(),
    // Only generate types for library build
    ...(isLib ? [dts({ outDir: 'dist/types' })] : []),
  ],
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src'),
    },
  },
  // Library build config (only used when BUILD_MODE=lib)
  ...(isLib && {
    build: {
      lib: {
        entry: {
          index: resolve(__dirname, 'src/index.ts'),
          'icons/index': resolve(__dirname, 'src/icons/index.ts'),
        },
        formats: ['es'],
        fileName: (_, entryName) => `${entryName}.js`,
      },
      rollupOptions: {
        external: ['vue', '@vueuse/core', 'reka-ui'],
      },
    },
  }),
  dts({ 
    outDir: 'dist/types',
    exclude: ['src/dev/**']
  })
})