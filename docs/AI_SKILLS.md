# AI Skills

As skills internas devem retornar JSON validado, sem texto solto quando houver contrato definido. A IA nao deve inventar dados financeiros, cadastrais ou historicos.

## 1. lead-summary

Entrada: dados do lead, historico, respostas do formulario.

Saida: resumo objetivo para o operador.

## 2. lead-qualification

Entrada: lead, origem, objetivo, disponibilidade, historico.

Saida: score 0-100, temperatura `FRIO`, `MORNO` ou `QUENTE`, motivos e proxima acao.

## 3. follow-up-suggestion

Entrada: lead, status, historico e regras da academia.

Saida: mensagem sugerida, canal recomendado e objetivo.

## 4. attendance-risk

Entrada: aluno, frequencia, pagamentos e engajamento.

Saida: risco de evasao, motivos e recomendacao.

## 5. payment-risk

Entrada: cobrancas, historico de atraso, plano e vencimentos.

Saida: risco de inadimplencia e sugestao de acao.

## 6. business-metrics-explainer

Entrada: indicadores financeiros e operacionais.

Saida: explicacao executiva simples para o dono da academia.

## 7. knowledge-answer

Entrada: pergunta do usuario e base de conhecimento da academia.

Saida: resposta somente com base nos documentos.

## Politicas

- Nao alterar dados diretamente no Laravel.
- Nao retornar decisoes financeiras finais.
- Nao inventar informacao ausente.
- Retornar campos explicitamente vazios quando a entrada nao sustentar uma conclusao.
- Registrar tipo de skill, provider, modelo, status e latencia em `ai_interactions` via Laravel.

