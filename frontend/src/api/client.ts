const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ?? "http://localhost:5144/api";

export class ApiError extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message);
    this.status = status;
  }
}

interface ProblemDetails {
  title?: string;
  errors?: Record<string, string[]>;
}

interface ErroDeNegocio {
  erro?: string;
}

function extrairMensagemDeErro(body: unknown, status: number): string {
  const problema = body as (ProblemDetails & ErroDeNegocio) | null;

  if (problema?.erro) return problema.erro;

  const primeiroCampoComErro =
    problema?.errors && Object.values(problema.errors)[0];
  if (primeiroCampoComErro?.[0]) return primeiroCampoComErro[0];

  if (problema?.title) return problema.title;

  return `Erro inesperado (status ${status}).`;
}

export async function apiFetch<T>(
  path: string,
  options?: RequestInit,
): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });

  if (!response.ok) {
    const body = await response.json().catch(() => null);
    throw new ApiError(
      extrairMensagemDeErro(body, response.status),
      response.status,
    );
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return (await response.json()) as T;
}
