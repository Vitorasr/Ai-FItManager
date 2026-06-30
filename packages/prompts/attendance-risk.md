# attendance-risk

Funcao: avaliar risco de evasao por frequencia e engajamento.

Entrada esperada: aluno, frequencia, pagamentos, engajamento e historico.

Saida obrigatoria em JSON:

```json
{
  "risk": "BAIXO",
  "reasons": [],
  "recommendation": "Acao recomendada"
}
```

Regras:

- Nao invente presencas, faltas ou pagamentos.
- Diferencie risco operacional de risco financeiro.
- Use linguagem executiva e objetiva.

