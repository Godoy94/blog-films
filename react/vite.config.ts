import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

const appRoot = fileURLToPath(new URL('.', import.meta.url))

export default defineConfig(({ mode }) => {
  const local = loadEnv(mode, appRoot, '')
  const parent = loadEnv(mode, path.resolve(appRoot, '..'), '')
  const apiKey = (
    process.env.OMDB_API_KEY ||
    process.env.VITE_OMDB_API_KEY ||
    local.OMDB_API_KEY ||
    local.VITE_OMDB_API_KEY ||
    parent.OMDB_API_KEY ||
    parent.VITE_OMDB_API_KEY ||
    ''
  ).trim()

  return {
    plugins: [react()],
    envPrefix: ['VITE_', 'OMDB_'],
    define: {
      __OMDB_API_KEY__: JSON.stringify(apiKey),
    },
    server: {
      port: 5173,
    },
    test: {
      environment: 'jsdom',
      setupFiles: './src/test/setup.ts',
    },
  }
})
