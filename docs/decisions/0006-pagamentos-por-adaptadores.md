# 0006. Pagamentos por adaptadores

- Status: Aceita
- Data: 2026-12-06

## Contexto

O Mapa é compra única. Ciclos é acompanhamento trimestral. As moedas previstas são BRL, PYG e USD. Os provedores e os preços não foram escolhidos.

## Decisão

`billing` descreve os dois produtos e as três moedas. A porta `PaymentProvider` existe como tipo. A lista de provedores é vazia.

`subscriptions` registra que Ciclos é trimestral e que a implementação está pendente. Não há cobrança, renovação nem webhook.

## Consequências

Nenhum SDK de pagamento entra no projeto agora. Quando um provedor for escolhido, ele será um adaptador atrás dessa porta, sem alterar o motor nem o caderno.
