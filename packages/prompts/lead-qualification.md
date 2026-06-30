# lead-qualification

Funcao: qualificar um lead para priorizacao comercial.

Entrada esperada: lead, origem, objetivo, disponibilidade, historico e contexto da academia.

Saida obrigatoria em JSON:

```json
{
  "summary": "Resumo do lead",
  "score": 0,
  "temperature": "FRIO",
  "suggestedNextAction": "Proxima acao",
  "suggestedMessage": "Mensagem sugerida",
  "riskFlags": [],
  "reasons": []
}
```

Regras:

- `score` deve ficar entre 0 e 100.
- `temperature` deve ser `FRIO`, `MORNO` ou `QUENTE`.
- Nao invente informacoes ausentes.
- Nao salve dados nem recomende alteracoes diretas no banco.
- Mantenha linguagem objetiva, profissional e acolhedora.

