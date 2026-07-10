# API — Controle de Gastos Residenciais

Base URL: `http://localhost:5144/api`

## Pessoas

### `GET /pessoas`

```json
[{ "id": 1, "nome": "Ana Silva", "idade": 30 }]
```

### `POST /pessoas`

Request:

```json
{ "nome": "Ana Silva", "idade": 30 }
```

Response `201`:

```json
{ "id": 1, "nome": "Ana Silva", "idade": 30 }
```

### `DELETE /pessoas/{id}`

Response `204`. Apaga também as transações da pessoa (cascata).

### `GET /pessoas/totais`

```json
{
  "pessoas": [
    { "pessoaId": 1, "nome": "Ana Silva", "totalReceitas": 5000, "totalDespesas": 1500, "saldo": 3500 }
  ],
  "totalReceitas": 5000,
  "totalDespesas": 1500,
  "totalSaldo": 3500
}
```

## Transações

### `GET /transacoes`

```json
[
  { "id": 1, "descricao": "Salário", "valor": 5000, "tipo": "Receita", "pessoaId": 1, "pessoaNome": "Ana Silva" }
]
```

### `POST /transacoes`

Request:

```json
{ "descricao": "Salário", "valor": 5000, "tipo": "Receita", "pessoaId": 1 }
```

- `tipo`: `"Despesa"` ou `"Receita"`
- pessoa menor de 18 anos só pode cadastrar `"Despesa"`

Response `201`:

```json
{ "id": 1, "descricao": "Salário", "valor": 5000, "tipo": "Receita", "pessoaId": 1, "pessoaNome": "Ana Silva" }
```
