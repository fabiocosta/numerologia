# 0007. Internacionalização inicial sem biblioteca

- Status: Aceita
- Data: 2026-12-06

## Contexto

A interface precisa nascer em português, espanhol e inglês. Uma biblioteca de i18n seria dependência cedo demais para um catálogo ainda pequeno.

## Decisão

`internationalization` exporta os três idiomas, os catálogos da página inicial e `getMessages()`. O idioma padrão da interface é `pt`.

Não há `next-intl` nem outra biblioteca. Não há prefixo de rota por idioma.

## Consequências

A prioridade comercial dos mercados continua em aberto. O padrão `pt` organiza a base técnica; não escolhe o primeiro mercado de lançamento.

Se o catálogo ou as rotas ficarem difíceis de manter, a adoção de uma biblioteca será uma decisão nova.
