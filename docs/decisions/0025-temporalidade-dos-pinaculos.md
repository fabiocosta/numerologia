# 0025. Temporalidade dos Pináculos no MVP

- Status: Aceita
- Data: 2026-12-07

## Contexto

A decisão [0022](0022-pinaculos.md) fixou a estrutura matemática e a duração dos quatro Pináculos. O dia da transição ficou em P17. Em 07/12/2026 o usuário aprovou a proposta 0.1 registrada em [PINNACLE_TEMPORALITY_PROPOSAL.md](../methodology/PINNACLE_TEMPORALITY_PROPOSAL.md).

Esta decisão não altera a fórmula nem as durações da decisão 0022. Não altera os Ciclos de Vida da decisão [0021](0021-ciclos-de-vida.md) nem os Desafios das decisões [0023](0023-desafios.md) e [0024](0024-temporalidade-dos-desafios.md). Não implementa cálculo e não muda o status global da metodologia.

## Decisão

No MVP, uma data já aceita produz os quatro números da decisão 0022 e os marcos de idade `T`, `T + 9` e `T + 18`, no sentido já aprovado: términos do primeiro, do segundo e do terceiro. O quarto ocupa o restante da vida. A sequência identifica o primeiro, o segundo, o terceiro e o quarto Pináculo.

O MVP não determina qual Pináculo está vigente numa data de consulta. Não exibe «Pináculo atual», «Pináculo vigente» nem equivalente. Não usa a data atual para escolher um Pináculo. Não há transição automática por aniversário nem por ano civil.

Não há regra de 29 de fevereiro, de hora de nascimento nem de fuso horário para os Pináculos, porque não há transição a calcular.

A relação do livro de 2002 com os Anos Pessoais 9 e 1 permanece contexto documental. Não governa a transição. O Ano Pessoal continua em P14.

As idades e o aniversário de Machado/ABRAN não entram. A fronteira dos Ciclos de Vida também não entra.

Uma revisão futura desta apresentação exige nova investigação, aprovação humana explícita e outra decisão, antes de qualquer implementação.

## O que permanece em aberto

Ano pessoal, mês pessoal, trimestre e a interpretação do produto. O dia de calendário da transição não foi escolhido: a decisão é não determiná-lo no MVP.

## Consequências

P17 fica resolvida na apresentação. O produto mostra os quatro Pináculos e os três marcos de idade, e não escolhe um vigente. P12 não é reaberta. P14 não recebe a regra do Ano Pessoal. P18 não recebe o texto definitivo da interface. P15, P16 e P20 não recebem fórmula.

Esta decisão não altera a decisão 0022. Não libera o motor, não implementa cálculo e não muda `METHODOLOGY_STATUS`.

## Fora desta decisão

Escolher o aniversário ou o ano civil como fronteira. Decidir a posse do dia da idade `T`. Tratar os nove anos como intervalo exato entre aniversários. Qualquer transição automática. A implementação no motor.
