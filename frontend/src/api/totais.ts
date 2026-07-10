import { apiFetch } from "./client";
import type { TotaisGerais } from "../types/Totais";

export function buscarTotais(): Promise<TotaisGerais> {
  return apiFetch<TotaisGerais>("/pessoas/totais");
}
