# Controle de Gastos Residenciais

Teste técnico prático: cadastro de pessoas, cadastro de transações e
consulta de totais (receitas, despesas e saldo por pessoa, mais o total
geral).

## Stack

- **Back-end**: ASP.NET Core Web API (.NET 10) + Entity Framework Core + SQLite
- **Front-end**: React + TypeScript (Vite)

## Como rodar

### Back-end

```bash
dotnet tool restore          # na raiz do repositório
cd backend
dotnet ef database update    # cria backend/gastos.db (só na primeira vez)
dotnet run                   # http://localhost:5144
```

### Front-end

```bash
cd frontend
npm install
npm run dev                  # http://localhost:5173
```

## Documentação

- Rotas da API: [docs/API.md](docs/API.md)
- O que cada pasta/arquivo faz: [docs/ESTRUTURA.md](docs/ESTRUTURA.md)

## Estrutura

```
backend/
  Controllers/
  Models/
  Dtos/
  Data/
  Services/

frontend/src/
  api/
  types/
  components/

docs/
  API.md
  diagrama-classes.png
  modelagem-banco.png
  API.md
  postman_collection.json
```

## Estrutura

```
Exemplo

```
<img width="610" height="907" alt="image" src="https://github.com/user-attachments/assets/efef6c8c-cdca-4224-8e3d-63953d6db0ab" />

