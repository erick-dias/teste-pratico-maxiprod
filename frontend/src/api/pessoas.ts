import { apiFetch } from "./client";
import type { NovaPessoa, Pessoa } from "../types/Pessoa";

export function listarPessoas(): Promise<Pessoa[]> {
  return apiFetch<Pessoa[]>("/pessoas");
}

export function criarPessoa(dados: NovaPessoa): Promise<Pessoa> {
  return apiFetch<Pessoa>("/pessoas", {
    method: "POST",
    body: JSON.stringify(dados),
  });
}

export function deletarPessoa(id: number): Promise<void> {
  return apiFetch<void>(`/pessoas/${id}`, { method: "DELETE" });
}
