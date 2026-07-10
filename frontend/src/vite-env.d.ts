/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** URL base da API (ex: http://localhost:5144/api). Opcional — tem um valor padrão em src/api/client.ts. */
  readonly VITE_API_BASE_URL?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
