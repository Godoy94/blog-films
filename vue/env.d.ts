/// <reference types="vite/client" />

declare module '*.vue' {
  import type { DefineComponent } from 'vue'
  const component: DefineComponent<object, object, unknown>
  export default component
}

interface EnvConfig {
  OMDB_API_KEY?: string
}

interface Window {
  __ENV?: EnvConfig
}

interface ImportMetaEnv {
  readonly OMDB_API_KEY?: string
  readonly VITE_OMDB_API_KEY?: string
}

declare const __OMDB_API_KEY__: string
