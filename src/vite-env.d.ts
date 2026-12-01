/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Endpoint POST JSON per i lead (es. Formspree, Web3Forms, CRM). Facoltativo. */
  readonly VITE_FORM_ENDPOINT?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
