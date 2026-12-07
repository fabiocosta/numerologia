# 0019. Caminho de Vida

- Status: Aceita
- Data: 2026-12-07

## Contexto

P6 estava pendente. A aprovação humana escolheu a montagem por componentes, com 11, 22 e 33 preservados no componente e no total. A soma de inteiros e a soma de todos os algarismos ficam de fora. Esta decisão vale para o MVP da metodologia numerológica pitagórica. A data válida vem da decisão [0018](0018-data-de-nascimento.md). A política de Expressão, Alma e Personalidade, na decisão [0016](0016-reducao-expressao-alma-personalidade.md), não é a desta. O motor não passa a `approved` por esta decisão.

## Decisão

O Caminho de Vida usa somente a montagem por componentes.

1. Reduzir o dia até encontrar 11, 22, 33 ou um único algarismo de 1 a 9. Enquanto o valor for maior que 9 e não for 11, 22 nem 33, substituí-lo pela soma dos algarismos.
2. Reduzir o mês pela mesma regra.
3. Reduzir o ano pela mesma regra.
4. Somar os três resultados preservados, cada um com o próprio valor. Um componente que parou em 22 entra como 22. A raiz 2, 4 ou 6 não o substitui antes dessa soma.
5. Reduzir a soma intermediária pela mesma regra, até 11, 22, 33 ou um único algarismo.
6. Se o resultado for 11, 22 ou 33, ele é o Caminho e o mestre. A raiz 2, 4 ou 6 fica registrada e não é aplicada.
7. Se o resultado for um dígito de 1 a 9, ele é o Caminho. Não há mestre.
8. 10, 12, 13, 14, 16, 19, 44 e qualquer outro inteiro fora de 11, 22 e 33 seguem. 13, 14, 16 e 19 não são capítulo nem indicador do Mapa.

`1987-01-22` reduz o dia 22, o mês 1 e o ano 1987 para 7. A soma 22 + 1 + 7 = 30 segue para 3. Esse 3 é o Caminho dessa data. As outras montagens também davam 3 e não foram escolhidas. `2018-11-29` fica 33. `1950-01-04` fica 11. As tabelas conferidas permanecem na proposta.

Esta lista de mestres não passa a pináculos, desafios, ciclos, ano pessoal nem mês pessoal. Também não altera a política já aceita do nome. A carga do mestre na soma seguinte fica decidida só dentro deste indicador: o valor preservado do componente entra na soma do Caminho.

Data incompleta ou inválida não produz Caminho. A trilha, quando a data foi aceita, guarda em separado:

- a data original recebida
- a data validada e normalizada
- o dia, o mês e o ano originais
- as etapas de redução de cada componente
- o resultado preservado de cada componente
- a soma intermediária dos componentes
- as etapas de redução da soma final
- a raiz não aplicada, quando o resultado for 11, 22 ou 33
- o resultado final
- o número mestre identificado, quando houver
- a versão da metodologia e a versão do cálculo

Com esses campos, a mesma data e a mesma versão refazem o resultado. O formato dos identificadores de versão continua em P20.

## Consequências

P6 fica resolvida. P4 continua parcial: dia, pináculos, desafios, ciclos, ano pessoal e mês pessoal seguem sem política. P10 a P15 não recebem fórmula.

Esta decisão não libera o motor, não implementa cálculo e não muda o status global da metodologia.
