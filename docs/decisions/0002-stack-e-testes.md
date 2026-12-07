# 0002. Stack inicial e testes nativos

- Status: Aceita
- Data: 2026-12-06

## Contexto

A stack candidata era Next.js, React, TypeScript, Tailwind CSS e PostgreSQL próprio, com três idiomas. A pasta não tinha projeto. Node.js 24 já executa TypeScript sem um transpilador à parte.

## Decisão

O scaffold segue o template atual do Next.js 16, com App Router, TypeScript, Tailwind 4, ESLint e diretório `src`.

Cache Components e React Compiler ficam desligados.

Os testes usam `node --test`. Não há Vitest, Jest nem outra biblioteca de teste. Arquivos de teste importam com extensão `.ts`; o restante do código segue o estilo do Next.js.

## Consequências

As dependências instaladas são as do template oficial, mais nada. PostgreSQL, PDF, pagamento, IA e i18n de terceiros continuam de fora até a etapa que precisar deles.

Quem for executar os testes precisa de Node.js 24, versão em que o removedor de tipos nativo foi verificado neste projeto.
