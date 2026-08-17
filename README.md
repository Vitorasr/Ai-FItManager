# Ai-FitManager

Sistema de gestao para academia de jiu-jitsu com backend Laravel, frontend React e core TypeScript para IA, bot e integracoes.

## Stack

- Backend oficial: Laravel API em `apps/backend`
- Frontend: React + TypeScript + TSX + Vite em `apps/web`
- AI Core / Bot: Node.js + TypeScript + Fastify + Zod + Pino em `apps/ai`
- Banco principal: SQLite
- Cache/fila: Redis
- IA local/futura: Ollama e OpenAI
- Contratos: TypeScript + Zod em `packages/contracts`
- Prompts: Markdown versionado em `packages/prompts`

## Estrutura

```txt
apps/
  backend/     Laravel API
  web/         React + Vite
  ai/          AI/Bot Service TypeScript
  api-legacy/  MVP antigo Node/Fastify isolado

packages/
  contracts/   Schemas Zod e tipos compartilhados
  prompts/     Prompts versionados
  shared-legacy/ Contratos antigos isolados

docs/
  ARCHITECTURE.md
  ROADMAP.md
  DEVELOPMENT.md
  AI_SKILLS.md
  METRICS.md

infra/
  docker/
  nginx/
  scripts/
```

## Divisao Sistema vs AI

Laravel e o sistema de registro oficial: regras de negocio, seguranca, financeiro, alunos, matriculas, pagamentos, permissoes e auditoria.

React e a interface de operacao.

O AI Service TypeScript resume, classifica, sugere follow-ups, atende bot e prepara payloads validados. Ele nao grava dados criticos diretamente no banco. O Laravel decide e persiste.

## Setup com Docker

```bash
npm run docker:up
```

URLs:

- Web: `http://localhost:5173`
- Laravel API: `http://localhost:8000/api`
- Laravel health: `http://localhost:8000/api/health`
- AI Service: `http://localhost:3344`
- AI health: `http://localhost:3344/health`
- Redis: `localhost:6379`
- Ollama: `http://localhost:11434`

## Setup Manual

Instale dependencias JS:

```bash
npm install
```

Backend:

```bash
cd apps/backend
composer install
cp .env.example .env
php artisan key:generate
php -r "file_exists('database/database.sqlite') || touch('database/database.sqlite');"
php artisan migrate
php artisan serve --host=0.0.0.0 --port=8000
```

Web:

```bash
npm run dev:web
```

AI:

```bash
npm run dev:ai
```

## Comandos

```bash
npm run dev:web
npm run dev:ai
npm run build:web
npm run build:ai
npm run typecheck
npm test
npm run docker:up
npm run docker:down
```

Backend:

```bash
cd apps/backend
php artisan migrate
php artisan test
```

## Metricas do Produto

O sistema deve acompanhar alunos inscritos, ativos, inativos, novos alunos, cancelamentos, churn, leads, conversoes, receita bruta, receita liquida, MRR, ticket medio, contas a receber, inadimplencia, DRE simplificada, lucro liquido, EBITDA, ROI, CAC, LTV, frequencia media e ocupacao de turmas.

As formulas iniciais estao em `docs/METRICS.md`.

## Fluxo Git para Dois Devs

- `main`: estavel.
- `develop`: integracao.
- `feat/system-*`: Laravel e regras do sistema.
- `feat/web-*`: frontend.
- `feat/ai-*`: AI service, prompts e contratos.
- `feat/infra-*`: Docker, deploy e scripts.

Commits:

```txt
feat(system): add laravel base
feat(web): add metrics dashboard
feat(ai): add lead qualification endpoint
feat(infra): add docker compose services
docs: add architecture roadmap
```

## Proximos Passos

1. Implementar auth e permissoes no Laravel.
2. Consolidar CRUDs de academias, usuarios, leads, alunos, planos e matriculas.
3. Criar financeiro com pagamentos, despesas, inadimplencia e DRE.
4. Conectar Laravel ao AI Service com auditoria em `ai_interactions`.
5. Evoluir providers Ollama/OpenAI e base de conhecimento.

