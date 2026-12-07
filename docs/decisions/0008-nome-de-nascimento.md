# 0008. Nome de nascimento e duas grafias

- Status: Aceita
- Data: 2026-12-06

## Contexto

P1 perguntava qual nome alimenta o Mapa Numerológico Integral e se o original sobrevive ao lado da forma usada no cálculo. A metodologia inteira continua pendente. O motor não passa a `approved` por esta decisão.

## Decisão

Expressão, Alma e Personalidade do Mapa usam o nome completo de nascimento como referência principal.

O cálculo guarda as duas cadeias: o nome original e a versão normalizada. Nenhuma das duas substitui a outra.

Nome civil posterior e nome social não substituem o nome de nascimento neste mapa.

## Consequências

Partículas, prenomes e sobrenomes que pertençam ao nome completo de nascimento fazem parte da fonte. O produto não mantém uma lista que os apague.

O procedimento que produz a versão normalizada continua pendente em P1 e P2. Enquanto ele não existir, não há cálculo de letras implementável.

Esta decisão não libera o motor.
