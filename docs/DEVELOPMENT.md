# Desenvolvimento

## Requisitos

- Node.js 20+
- npm 10+
- PHP 8.2+
- Composer 2+
- Docker e Docker Compose

## Setup com Docker

```bash
docker compose up --build
```

URLs locais:

- Web: `http://localhost:5173`
- Backend Laravel: `http://localhost:8000`
- Backend healthcheck: `http://localhost:8000/api/health`
- AI Service: `http://localhost:3344`
- AI healthcheck: `http://localhost:3344/health`
- Ollama: `http://localhost:11434`

## Setup Manual

Backend:

```bash
cd apps/backend
composer install
cp .env.example .env
php artisan key:generate
php artisan migrate
php artisan serve --host=0.0.0.0 --port=8000
```

Web:

```bash
npm install
npm run dev:web
```

AI:

```bash
npm install
npm run dev:ai
```

## Scripts da Raiz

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

## Git

Branches principais:

- `main`: versao estavel.
- `develop`: integracao.
- `feat/system-*`: backend Laravel e regras do sistema.
- `feat/web-*`: frontend React.
- `feat/ai-*`: AI Service, prompts e contratos de IA.
- `feat/infra-*`: Docker, deploy, Nginx e scripts.

Padrao de commits:

```txt
feat(system): add laravel base
feat(web): add metrics dashboard
feat(ai): add lead qualification endpoint
feat(infra): add docker compose services
docs: add architecture roadmap
```

