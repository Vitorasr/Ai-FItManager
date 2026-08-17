# AI FitManager - Roadmap revisado

## 1. Nova decisão de arquitetura

O projeto será dividido em três blocos principais:

```txt
1. Backend do sistema de gerenciamento
   Laravel API

2. Frontend do sistema de gerenciamento
   React + TypeScript + TSX + Vite

3. Camada de Bot, API externa, IA e automações
   Node.js + TypeScript
```

## 2. Responsabilidade de cada parte

### Backend Laravel

Responsável pelo sistema oficial de gestão.

Escopo:

```txt
- Autenticação
- Usuários
- Permissões
- Academias
- Leads
- Alunos
- Matrículas
- Planos
- Aulas experimentais
- Follow-ups
- Financeiro futuro
- Auditoria
- Dashboard operacional
- APIs internas para o frontend
```

Laravel será o dono do banco principal.

### Front React TSX Vite

Responsável pela interface web do sistema de gerenciamento.

Escopo:

```txt
- Login
- Dashboard
- Kanban de leads
- Cadastro e detalhe de leads
- Gestão de alunos
- Gestão de aulas experimentais
- Follow-ups
- Telas de IA assistiva
- Configurações da academia
```

### Camada TypeScript AI/Bot/API

Responsável por inteligência, automações e integrações.

Escopo:

```txt
- Bot de atendimento
- API de IA
- Integração com WhatsApp oficial futuramente
- Integração com Ollama/OpenAI
- RAG/base de conhecimento
- Classificação de leads
- Sugestão de follow-up
- Resumo de histórico
- Geração de mensagens
- Webhooks externos
- Jobs assíncronos
- Observabilidade da IA
```

---

# 3. Arquitetura recomendada

```txt
[React TSX + Vite]
        |
        | HTTP
        v
[Laravel API - Sistema de Gestão]
        |
        | Banco principal
        v
[PostgreSQL ou MySQL]
        |
        | HTTP interno / Queue / Webhook
        v
[TypeScript AI/Bot Service]
        |
        | Provider abstraction
        v
[Ollama local / OpenAI API / WhatsApp API]
```

## Regra principal

Laravel é o sistema de registro oficial.

TypeScript AI/Bot não deve ser dono dos dados principais.

Correto:

```txt
Laravel salva leads, alunos, matrículas e histórico.
AI Service recebe contexto, processa e devolve sugestão.
Laravel decide se salva ou não o resultado.
```

Errado:

```txt
AI Service altera status de lead direto no banco principal.
Bot muda matrícula sem passar pelo Laravel.
IA cria registros críticos sem auditoria.
```

---

# 4. Estrutura de repositório recomendada

## Opção recomendada: monorepo híbrido

```txt
ai-fitmanager/
  apps/
    backend/
      Laravel API

    web/
      React + Vite + TSX

    ai/
      Node.js + TypeScript AI/Bot Service

  packages/
    contracts/
      Tipos e contratos compartilhados em TypeScript

    prompts/
      Prompts versionados

  infra/
    docker/
    nginx/
    scripts/

  docs/
    ROADMAP.md
    ARCHITECTURE.md
    DEVELOPMENT.md
```

Estrutura detalhada:

```txt
apps/
  backend/
    app/
    bootstrap/
    config/
    database/
      migrations/
      seeders/
    routes/
      api.php
    tests/
    composer.json
    Dockerfile

  web/
    src/
      pages/
      components/
      services/
      hooks/
      routes/
      types/
    package.json
    Dockerfile
    vite.config.ts

  ai/
    src/
      server.ts
      app.ts
      config/
      providers/
        ai-provider.ts
        ollama.provider.ts
        openai.provider.ts
      modules/
        chat/
        lead-intelligence/
        knowledge-base/
        whatsapp/
        webhooks/
        jobs/
      lib/
        logger.ts
        http.ts
    package.json
    Dockerfile

packages/
  contracts/
    src/
      lead.contracts.ts
      ai.contracts.ts
      webhook.contracts.ts

  prompts/
    lead-summary.md
    lead-qualification.md
    follow-up-suggestion.md
```

---

# 5. Banco de dados

## Recomendação

Usar PostgreSQL.

Motivos:

```txt
- Melhor para produção
- Melhor concorrência
- Melhor backup
- Melhor para relatórios
- Permite pgvector no futuro
- Funciona bem com Laravel
- Evita limitação do SQLite
```

Banco principal:

```txt
PostgreSQL
```

Cache/fila:

```txt
Redis
```

Armazenamento de vetores no futuro:

```txt
PostgreSQL + pgvector
```

---

# 6. Docker Compose recomendado

```yaml
services:
  backend:
    build:
      context: .
      dockerfile: apps/backend/Dockerfile
    container_name: fitmanager-backend
    restart: unless-stopped
    working_dir: /var/www/html
    environment:
      APP_ENV: local
      APP_DEBUG: true
      APP_URL: http://localhost:8000
      DB_CONNECTION: pgsql
      DB_HOST: postgres
      DB_PORT: 5432
      DB_DATABASE: fitmanager
      DB_USERNAME: fitmanager
      DB_PASSWORD: fitmanager
      REDIS_HOST: redis
      AI_SERVICE_URL: http://ai:3344
    ports:
      - "8000:8000"
    volumes:
      - ./apps/backend:/var/www/html
    depends_on:
      - postgres
      - redis
      - ai

  web:
    build:
      context: .
      dockerfile: apps/web/Dockerfile
    container_name: fitmanager-web
    restart: unless-stopped
    environment:
      VITE_API_URL: http://localhost:8000/api
    ports:
      - "5173:5173"
    volumes:
      - ./apps/web:/app
      - /app/node_modules
    depends_on:
      - backend

  ai:
    build:
      context: .
      dockerfile: apps/ai/Dockerfile
    container_name: fitmanager-ai
    restart: unless-stopped
    environment:
      NODE_ENV: development
      PORT: 3344
      HOST: 0.0.0.0
      AI_PROVIDER: ollama
      OLLAMA_BASE_URL: http://ollama:11434
      AI_MODEL: qwen2.5:3b-instruct
      EMBEDDING_MODEL: nomic-embed-text
      BACKEND_API_URL: http://backend:8000/api
    ports:
      - "3344:3344"
    volumes:
      - ./apps/ai:/app
      - /app/node_modules
    depends_on:
      - ollama

  postgres:
    image: postgres:16-alpine
    container_name: fitmanager-postgres
    restart: unless-stopped
    environment:
      POSTGRES_DB: fitmanager
      POSTGRES_USER: fitmanager
      POSTGRES_PASSWORD: fitmanager
    ports:
      - "5432:5432"
    volumes:
      - postgres_data:/var/lib/postgresql/data

  redis:
    image: redis:7-alpine
    container_name: fitmanager-redis
    restart: unless-stopped
    ports:
      - "6379:6379"

  ollama:
    image: ollama/ollama:latest
    container_name: fitmanager-ollama
    restart: unless-stopped
    ports:
      - "11434:11434"
    volumes:
      - ollama_data:/root/.ollama

volumes:
  postgres_data:
  ollama_data:
```

---

# 7. Comandos de setup

## Clonar

```bash
git clone https://github.com/Vitorasr/Ai-FItManager.git
cd Ai-FItManager
```

## Criar branch develop

```bash
git checkout main
git pull origin main
git checkout -b develop
git push -u origin develop
```

---

## Subir com Docker

```bash
docker compose up --build -d
```

## Ver logs

```bash
docker compose logs -f backend
docker compose logs -f web
docker compose logs -f ai
```

## Baixar modelos Ollama

```bash
docker exec -it fitmanager-ollama ollama pull qwen2.5:3b-instruct
docker exec -it fitmanager-ollama ollama pull nomic-embed-text
```

---

# 8. Setup Laravel

Dentro do container:

```bash
docker exec -it fitmanager-backend sh
```

Instalar dependências:

```bash
composer install
```

Criar `.env`:

```bash
cp .env.example .env
```

Gerar chave:

```bash
php artisan key:generate
```

Rodar migrations:

```bash
php artisan migrate
```

Rodar seed:

```bash
php artisan db:seed
```

Rodar testes:

```bash
php artisan test
```

Rodar servidor local, caso não use Nginx:

```bash
php artisan serve --host=0.0.0.0 --port=8000
```

---

# 9. Setup Web React

Dentro de `apps/web`:

```bash
npm install
npm run dev
```

Variável:

```env
VITE_API_URL=http://localhost:8000/api
```

---

# 10. Setup AI Service TS

Dentro de `apps/ai`:

```bash
npm install
npm run dev
```

Variáveis:

```env
PORT=3344
HOST=0.0.0.0
AI_PROVIDER=ollama
OLLAMA_BASE_URL=http://localhost:11434
AI_MODEL=qwen2.5:3b-instruct
EMBEDDING_MODEL=nomic-embed-text
BACKEND_API_URL=http://localhost:8000/api
```

---

# 11. Divisão entre dois devs

## Dev 1 - Sistema de gerenciamento

Stack:

```txt
Laravel
PostgreSQL
Redis
React TSX Vite
```

Responsabilidades:

```txt
- Backend Laravel
- Modelagem principal
- Migrations
- Auth
- Permissões
- CRUDs principais
- Dashboard
- Gestão de leads
- Gestão de alunos
- Gestão de aulas
- Integração com AI Service via HTTP
```

Branches:

```txt
feat/system-laravel-base
feat/system-auth
feat/system-leads
feat/system-students
feat/system-dashboard
feat/system-ai-integration
```

## Dev 2 - AI/Bot/API

Stack:

```txt
Node.js
TypeScript
Fastify ou Hono
Ollama
OpenAI API futuro
Redis queues
RAG
```

Responsabilidades:

```txt
- Serviço apps/ai
- Providers de IA
- Prompts
- RAG
- Bot
- Webhooks
- Classificação de lead
- Sugestão de follow-up
- Resumo automático
- Contratos de comunicação
```

Branches:

```txt
feat/ai-service-base
feat/ai-ollama-provider
feat/ai-lead-summary
feat/ai-lead-score
feat/ai-followup-suggestion
feat/ai-rag
feat/ai-whatsapp-webhook
```

---

# 12. Contrato Laravel -> AI Service

Laravel chama o AI Service por HTTP.

Exemplo:

```http
POST /ai/leads/suggest-follow-up
```

Payload:

```json
{
  "lead": {
    "id": "lead_123",
    "name": "João",
    "age": 28,
    "phone": "********9999",
    "mainGoal": "defesa pessoal",
    "previousExperience": "nenhuma",
    "physicalLimitation": "dor no joelho",
    "availability": "noite",
    "status": "FORMULARIO_RESPONDIDO"
  },
  "academy": {
    "id": "academy_123",
    "name": "Academia Matriz",
    "tone": "profissional e objetivo"
  }
}
```

Resposta:

```json
{
  "summary": "Lead iniciante interessado em defesa pessoal, disponível à noite e com limitação no joelho.",
  "score": 82,
  "temperature": "QUENTE",
  "suggestedNextAction": "Agendar aula experimental",
  "suggestedMessage": "Olá, João! Vi que você busca defesa pessoal e tem disponibilidade à noite. Podemos agendar uma aula experimental e orientar os cuidados com seu joelho antes do treino.",
  "riskFlags": [
    "limitação física informada"
  ]
}
```

Regra:

```txt
AI Service apenas sugere.
Laravel salva, audita e decide.
```

---

# 13. Roadmap revisado

## Fase 0 - Reorganização do repositório

Responsáveis: ambos

```txt
- Criar develop
- Criar apps/backend Laravel
- Manter ou recriar apps/web React Vite
- Criar apps/ai TypeScript
- Criar packages/contracts
- Criar docs
- Criar docker-compose novo
- Criar .env.example por app
```

Critério de aceite:

```txt
- docker compose sobe backend, web, ai, postgres, redis e ollama
- /api/health funciona no Laravel
- /health funciona no AI Service
- React abre na porta 5173
```

---

## Fase 1 - Laravel base

Responsável: Dev 1

```txt
- Instalar Laravel
- Configurar PostgreSQL
- Configurar Redis
- Criar migrations iniciais
- Criar autenticação
- Criar policies/permissions
- Criar API resources
- Criar healthcheck
- Criar seed admin
```

Entidades iniciais:

```txt
- User
- Academy
- Lead
- LeadAnswer
- TrialClass
- FollowUp
- LeadEvent
```

---

## Fase 2 - React integrado ao Laravel

Responsável: Dev 1

```txt
- Ajustar VITE_API_URL
- Criar client HTTP
- Implementar login real
- Proteger rotas no frontend
- Integrar dashboard
- Integrar leads
- Integrar Kanban
- Integrar detalhe do lead
- Integrar aula experimental
- Integrar follow-up
```

---

## Fase 3 - AI Service base

Responsável: Dev 2

```txt
- Criar app TypeScript
- Configurar Fastify ou Hono
- Criar endpoint /health
- Criar logger
- Criar provider abstraction
- Criar Ollama provider
- Criar mock provider para testes
- Criar schemas Zod
- Criar contratos de entrada e saída
```

Endpoints iniciais:

```txt
GET  /health
POST /ai/leads/summarize
POST /ai/leads/qualify
POST /ai/leads/suggest-follow-up
```

---

## Fase 4 - Integração Laravel + AI

Responsáveis: ambos

```txt
- Criar AI client no Laravel
- Criar endpoints Laravel que chamam AI Service
- Criar botão no frontend: "Resumir lead"
- Criar botão: "Sugerir follow-up"
- Criar botão: "Classificar lead"
- Salvar resposta aprovada pelo usuário
- Registrar evento de auditoria
```

Fluxo:

```txt
React -> Laravel -> AI Service -> Laravel -> React
```

---

## Fase 5 - RAG e base da academia

Responsável: Dev 2

```txt
- Criar base de conhecimento
- Criar ingestão de documentos
- Criar chunks
- Criar embeddings
- Criar busca semântica
- Gerar resposta com contexto
- Impedir resposta sem base
```

---

## Fase 6 - Produção mínima

Responsáveis: ambos

```txt
- CI com GitHub Actions
- Testes Laravel
- Typecheck TS
- Build Web
- Build AI
- Docker final
- Backup PostgreSQL
- Logs estruturados
- LGPD no formulário
- Rate limit
- Monitoramento
```

---

# 14. Fluxo Git revisado

## Atualizar develop

```bash
git checkout develop
git pull --ff-only origin develop
```

## Criar branch

Sistema:

```bash
git checkout -b feat/system-auth
```

IA:

```bash
git checkout -b feat/ai-service-base
```

## Antes de PR

Para Laravel:

```bash
cd apps/backend
composer test
php artisan test
```

Para Web:

```bash
cd apps/web
npm run typecheck
npm run build
npm run lint
```

Para AI:

```bash
cd apps/ai
npm run typecheck
npm run build
npm run lint
npm test
```

## Rebase antes do push

```bash
git fetch origin
git rebase origin/develop
git push --force-with-lease
```

---

# 15. Padrão de commits

```txt
feat(system): add laravel auth
feat(system): add lead module
feat(web): integrate lead dashboard
feat(ai): add ollama provider
feat(ai): add lead qualification endpoint
fix(system): validate lead phone
fix(ai): handle model timeout
chore(docker): add postgres and redis
docs: update architecture roadmap
```

---

# 16. Decisão final

A separação correta fica assim:

```txt
Laravel = gestão, dados oficiais, regras de negócio e segurança
React Vite = interface do usuário
TypeScript AI = bot, inteligência, integrações e automações
PostgreSQL = banco principal
Redis = fila/cache
Ollama/OpenAI = provedores de IA
```

Essa arquitetura é mais madura que deixar tudo em Node ou tudo em Laravel.

Laravel segura o operacional com robustez.

TypeScript segura a IA com flexibilidade.

React entrega interface rápida.

O projeto fica dividido em duas frentes reais para dois devs sem um pisar no tatame do outro.
