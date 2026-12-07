# 0009. Classificação do Y confirmada pela pessoa

- Status: Aceita
- Data: 2026-12-06

## Contexto

P3 deixava o Y em aberto. Uma proposta anterior sugeria uma regra ortográfica automática. Essa regra não foi aprovada. O motor não passa a `approved` por esta decisão.

## Decisão

Y vale 7.

A classe de cada Y, vogal ou consoante, segue a função fonética desse Y na pronúncia do nome. Cada ocorrência pode ter uma classe diferente das outras.

Quando o nome contém Y, a pessoa confirma a classe de cada ocorrência antes de a Alma e a Personalidade serem finalizadas. A classe escolhida fica no snapshot do cálculo.

Não há identificador fonético automático. A IA não classifica letras.

A Expressão soma todas as letras. A classe do Y não tira nem acrescenta letra nessa soma. Cada Y entra com o valor 7.

## Consequências

Alma e Personalidade de um nome com Y ficam incompletas até a confirmação. A Expressão não espera essa confirmação para saber quais letras entram. A política de redução da Expressão, da Alma e da Personalidade continua pendente.

A mesma grafia pode produzir Almas diferentes se a pessoa confirmar classes diferentes. O snapshot torna essa escolha reproduzível.

Esta decisão não libera o motor.
