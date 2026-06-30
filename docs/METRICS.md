# Metricas Empresariais

## Operacionais

- Alunos inscritos
- Alunos ativos
- Alunos inativos
- Novos alunos no mes
- Cancelamentos no mes
- Frequencia media dos alunos
- Ocupacao das turmas

## Comerciais

- Leads recebidos
- Conversao lead -> aula experimental
- Conversao aula experimental -> matricula
- Churn
- CAC
- LTV
- LTV/CAC

## Financeiras

- Receita bruta
- Receita liquida
- Receita recorrente mensal
- Ticket medio
- Contas a receber
- Valor inadimplente
- Taxa de inadimplencia
- P&L / DRE simplificada
- LL / Lucro liquido
- EBITDA
- Margem EBITDA
- ROI

## Formulas Iniciais

- Receita bruta = soma de todos os pagamentos gerados no periodo.
- Receita liquida = receita bruta - descontos - estornos - taxas.
- Inadimplencia % = valor vencido em aberto / receita prevista do periodo * 100.
- Lucro liquido = receita liquida - despesas totais - impostos.
- EBITDA = lucro operacional + depreciacao + amortizacao.
- Margem EBITDA = EBITDA / receita liquida * 100.
- ROI = (ganho obtido - investimento) / investimento * 100.
- Ticket medio = receita liquida / quantidade de alunos pagantes.
- Churn = cancelamentos do periodo / alunos ativos no inicio do periodo * 100.
- Conversao lead -> matricula = matriculas originadas de leads / total de leads * 100.

## Observacoes

As metricas financeiras devem ser calculadas no Laravel, com base em pagamentos, despesas, planos e matriculas persistidos. A IA pode explicar indicadores, mas nao deve produzir numeros oficiais sem dados auditaveis.

