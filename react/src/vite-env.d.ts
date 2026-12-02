/// <reference types="vite/client" />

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
