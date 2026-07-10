import { apiFetch } from './client'
import type { TotaisGerais } from '../types/Totais'

/** Totais são sempre calculados no backend (GET /api/pessoas/totais), nunca no front. */
export function buscarTotais(): Promise<TotaisGerais> {
  return apiFetch<TotaisGerais>('/pessoas/totais')
}
