# payment-risk

Funcao: avaliar risco de inadimplencia.

Entrada esperada: cobrancas, historico de atraso, plano, vencimentos e pagamentos.

Saida obrigatoria em JSON:

```json
{
  "risk": "BAIXO",
  "reasons": [],
  "suggestedAction": "Acao sugerida"
}
```

Regras:

- Nao invente valores, vencimentos ou status de pagamento.
- Nao gere cobranca juridica sem regra explicita da academia.
- A recomendacao deve ser conservadora e auditavel.

