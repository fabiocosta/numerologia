# 0014. Pirâmide Numerológica como camada pós-MVP do Mapa

- Status: Aceita
- Data: 2026-12-06

## Contexto

O Mapa Numerológico Integral é o relatório pitagórico de compra única. A Pirâmide Numerológica foi escolhida como uma segunda camada de aprofundamento desse Mapa, para uma fase posterior.

A metodologia em curso é a pitagórica. O motor permanece `pending`. Incluir a pirâmide agora misturaria outro conjunto de regras com o mapa que ainda está sendo especificado.

## Decisão

A Pirâmide Numerológica é uma segunda camada de aprofundamento do Mapa Numerológico Integral. O planejamento é exclusivo de uma fase pós-MVP.

Nesta fase:

- A pirâmide não é implementada.
- Os cálculos da pirâmide não entram no motor pitagórico.
- As regras matemáticas da pirâmide não entram na especificação pitagórica nem nas pendências P1–P20.
- Não há preço, texto, PDF nem entrada de catálogo para a pirâmide.

A integração futura é um módulo complementar do Mapa Numerológico Integral. Não é um terceiro produto, ao lado de Ciclos, nem um domínio irmão, como a astrologia. O módulo, quando existir, calcula e interpreta a pirâmide à parte do motor pitagórico.

Quem já possui o Mapa pode receber a pirâmide como aprofundamento adicional. A posse do Mapa é o vínculo. Preço e mecanismo de acesso ficam para a fase pós-MVP.

## Consequências

As etapas atuais do roteiro entregam o Mapa pitagórico sem a pirâmide. `METHODOLOGY_ID` continua `pythagorean`. `METHODOLOGY_STATUS` não muda por esta decisão.

A fase pós-MVP começa com uma decisão própria. Essa decisão escolhe o lugar do módulo e abre uma especificação separada para as regras da pirâmide. Até lá, o repositório não ganha pasta, função nem teste da pirâmide.

Esta decisão não aprova fórmula pitagórica e não libera o motor.
