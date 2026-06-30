# Docker

## Servicos

- `backend`: Laravel API em `http://localhost:8000`
- `web`: React/Vite em `http://localhost:5173`
- `ai`: AI Service TypeScript em `http://localhost:3344`
- `postgres`: PostgreSQL local
- `redis`: Redis local
- `ollama`: Ollama local

## Comandos

```bash
docker compose up --build
docker compose down
docker compose down -v
docker compose logs -f backend
docker compose logs -f ai
docker compose logs -f web
```

## Healthchecks

```bash
curl http://localhost:8000/api/health
curl http://localhost:3344/health
```

## Observacoes

- O Laravel e o sistema de registro oficial.
- O AI Service usa `AI_PROVIDER=mock` por padrao.
- O Postgres e Redis usam volumes nomeados locais.
- `ollama` sobe sem baixar modelo automaticamente. O pull do modelo deve ser feito manualmente quando o provider Ollama for implementado.

