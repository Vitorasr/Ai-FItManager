# Arquitetura

O Ai-FitManager sera organizado como um monorepo com tres aplicacoes principais:

```txt
React Web -> Laravel API -> PostgreSQL/Redis
Laravel API -> AI Service TypeScript
AI Service -> Ollama/OpenAI/WhatsApp futuramente
```

## Responsabilidades

- Laravel API: sistema de registro oficial. Centraliza regras de negocio, seguranca, gestao operacional, financeiro, auditoria, permissoes e persistencia.
- React Web: interface de operacao para recepcao, comercial, financeiro, gestores e donos da academia.
- AI Service TypeScript: inteligencia, bot, RAG, automacoes, classificacao, resumo e sugestoes. Nao altera dados criticos diretamente no banco.
- PostgreSQL: banco principal do sistema de gestao.
- Redis: cache, filas e suporte a jobs.
- Ollama/OpenAI: providers de IA para tarefas de linguagem, classificacao, resumo e respostas assistidas.

## Fluxo de Dados

1. O operador usa o frontend React em `apps/web`.
2. O frontend consome a Laravel API em `apps/backend`.
3. A Laravel API valida dados, aplica regras, salva no PostgreSQL e publica/cacheia trabalho no Redis quando necessario.
4. Quando houver uma tarefa inteligente, Laravel chama o AI Service em `apps/ai`.
5. O AI Service retorna JSON validado, com resumo, classificacao, sugestao ou resposta.
6. Laravel decide se a sugestao sera persistida, exibida, descartada ou enviada para aprovacao.

## Regra de Ouro da IA

A IA nao e fonte de verdade e nao deve gravar diretamente informacoes criticas como pagamentos, matriculas, cancelamentos, despesas ou alteracoes cadastrais sensiveis. Ela deve produzir payloads validados para o Laravel decidir e auditar.

## Estrutura

```txt
apps/
  backend/  Laravel API
  web/      React + Vite + TypeScript
  ai/       Node.js + TypeScript + Fastify

packages/
  contracts/  Schemas Zod e tipos compartilhados entre Web e AI
  prompts/    Prompts versionados

docs/          Documentacao tecnica e produto
infra/         Docker, Nginx e scripts operacionais
```

## Contratos

Os contratos TypeScript ficam em `packages/contracts`. Eles sao usados diretamente pelo frontend e pelo AI Service. O Laravel deve espelhar esses contratos em Form Requests, DTOs ou validacoes equivalentes, sem depender de runtime TypeScript.

