/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_API_URL: string;
  readonly VITE_LOADING_INFO?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
