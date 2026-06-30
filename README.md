# MVP Academia de Jiu-Jitsu

Monorepo para captacao de interessados e acompanhamento de aula experimental em uma academia de jiu-jitsu.

## Stack

- Frontend: React + Vite + TypeScript
- Backend: Node.js + TypeScript + Fastify
- Banco: SQLite
- ORM: Prisma
- Validacao: Zod

## Estrutura

```txt
apps/
  api/    Fastify, Prisma, rotas REST
  web/    React, Vite, painel e formulario publico
packages/
  shared/ Schemas Zod e tipos compartilhados
```

## Banco local

O MVP usa SQLite via Prisma. A URL padrao fica em `apps/api/.env`:

```env
DATABASE_URL="file:./dev.db"
PORT=3333
HOST=0.0.0.0
CORS_ORIGIN=http://localhost:5173
```

Com essa configuracao, o arquivo do banco fica em `apps/api/prisma/dev.db`.

Observacao tecnica: o conector SQLite do Prisma 5.22 nao suporta `enum` no `schema.prisma`.
Por isso `UserRole`, `LeadStatus`, `LeadSource` e `FollowUpType` sao persistidos como `String`
e validados nos schemas Zod compartilhados em `packages/shared/src/index.ts`.

## Instalacao local

```bash
npm install
cp .env.example apps/api/.env
npm run prisma:generate
npm run migrate
npm run seed
```

Comandos Prisma:

```bash
npm run prisma:generate
npm run migrate
npm run seed
npm run studio
```

## Execucao

Em um terminal:

```bash
npm run dev:api
```

Em outro terminal:

```bash
npm run dev:web
```

URLs:

- Frontend: `http://localhost:5173`
- Painel admin: `http://localhost:5173/admin`
- API: `http://localhost:3333`
- Healthcheck: `http://localhost:3333/health`

## Prisma Studio

```bash
npm run studio
```

## Modelo de dados

- `Academy`: academia, contatos, endereco, usuarios e leads.
- `User`: usuario interno do painel.
- `Lead`: interessado e respostas principais do formulario.
- `LeadAnswer`: respostas historicas por pergunta.
- `TrialClass`: aula experimental 1:1 com `Lead`.
- `FollowUp`: acompanhamentos 1:N por lead.
- `LeadEvent`: historico 1:N por lead, com `metadata` como JSON serializado em `String`.

Exemplos de queries Prisma:

- `apps/api/prisma/query-examples.ts`

Seed inicial:

- `apps/api/prisma/seed.ts`

## Docker opcional

Docker Compose nao e obrigatorio para rodar o banco local. Ele existe apenas como alternativa para subir a API em container com SQLite persistido em volume.

```bash
docker compose up --build
```

## Checks

```bash
npm run typecheck
npm run build
npm run lint
npm audit --omit=dev
```

## Fluxo do MVP

1. Interessado preenche o formulario publico em `/`.
2. API cria `Lead`, `LeadAnswer` e evento de auditoria.
3. Admin acompanha em `/admin` com metricas e Kanban por status.
4. Admin abre detalhe do lead, agenda ou registra aula experimental.
5. Admin registra follow-up, altera status para interessado, matriculado ou perdido.

## Fora do escopo

- WhatsApp oficial
- Pagamento
- Financeiro
- Integracao com Next Fit
