# 0001. Monólito modular

- Status: Aceita
- Data: 2026-12-06

## Contexto

O produto começa com dois produtos comerciais, um caderno e a previsão de astrologia depois. Separar isso em serviços agora aumentaria operação sem uma fronteira de deploy real.

## Decisão

Um único aplicativo Next.js organiza o código por domínio:

- `numerology/engine`
- `numerology/interpretation`
- `numerology/reports`
- `integration-notebook`
- `users`
- `billing`
- `subscriptions`
- `internationalization`

Código de produção de um domínio não importa outro domínio. A interface em `src/app` permanece fina.

## Consequências

Astrologia futura entra como domínio irmão, com o próprio motor. Relatórios distinguem a metodologia pelo carimbo, sem fundir as regras.

A ligação entre o produto Ciclos e o catálogo comercial é verificada num teste, não num import de produção.
