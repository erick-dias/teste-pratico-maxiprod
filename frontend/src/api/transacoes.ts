import { apiFetch } from "./client";
import type { NovaTransacao, Transacao } from "../types/Transacao";

export function listarTransacoes(): Promise<Transacao[]> {
  return apiFetch<Transacao[]>("/transacoes");
}

export function criarTransacao(dados: NovaTransacao): Promise<Transacao> {
  return apiFetch<Transacao>("/transacoes", {
    method: "POST",
    body: JSON.stringify(dados),
  });
}
