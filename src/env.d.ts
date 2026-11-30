interface EnvConfig {
  OMDB_API_KEY?: string;
}

interface Window {
  __ENV?: EnvConfig;
}
