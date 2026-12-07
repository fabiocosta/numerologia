# 0018. Data de nascimento

- Status: Aceita
- Data: 2026-12-07

## Contexto

P5 estava pendente. A aprovação humana aceitou os itens de data do checklist de [BIRTH_DATE_AND_LIFE_PATH_PROPOSAL.md](../methodology/BIRTH_DATE_AND_LIFE_PATH_PROPOSAL.md). Esta decisão vale para o MVP da metodologia numerológica pitagórica. O Caminho de Vida está na decisão [0019](0019-caminho-de-vida.md). O motor não passa a `approved` por esta decisão.

## Decisão

O calendário do cálculo é o gregoriano proléptico. A regra de bissexto vale para todo ano aceito, inclusive antes de 1582: o ano é bissexto quando é divisível por 4, e um ano de século só quando também é divisível por 400. `2000-02-29` entra. `1900-02-29` e `1500-02-29` não entram.

Não há conversão a partir de outro calendário. Não há lacuna histórica local. `1582-10-10` é válida nesta regra. O lugar do nascimento não altera a data.

A forma interna é `YYYY-MM-DD`, só a data. Não há hora, minuto, segundo, fração nem fuso. `1987-01-22T00:00:00-03:00` não é entrada de cálculo e não é cortada para aproveitar o dia.

Dia, mês e ano são inteiros. A data de referência `1987-01-22` é dia 22, mês 1 e ano 1987. A frase exibida, em qualquer idioma, não entra no cálculo.

No MVP, o ano aceito vai de `0001` a `9999`, inclusive. `0000`, anos negativos e anos acima de `9999` não entram. Um ano com menos de quatro algarismos não é expandido e não ganha zeros. `87` não vira `1987` nem `0087`. `0087-01-22`, escrito com quatro dígitos, é o ano 87.

A data entra no cálculo quando os três inteiros formam um dia real desse calendário, dentro do intervalo. Data impossível não é corrigida. `1987-04-31` não vira `1987-05-01`. Data incompleta, com dia, mês ou ano ausente, ou sem a forma completa, não produz número.

A recusa ou a ausência da data não invalida Expressão, Alma nem Personalidade. O nome e a data são entradas distintas. Esta decisão não altera a [0017](0017-estados-dos-indicadores-do-nome.md).

## Consequências

P5 fica resolvida. P6 recebe a data já validada. Dia de nascimento, ciclos, pináculos, desafios, ano pessoal e mês pessoal continuam sem fórmula.

A trilha guarda a data recebida e a data normalizada `YYYY-MM-DD`. O restante da trilha do Caminho está na decisão 0019. O formato do identificador de versão continua em P20.

Esta decisão não libera o motor, não implementa cálculo e não muda o status global da metodologia.
