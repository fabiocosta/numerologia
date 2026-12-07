# 0016. Redução de Expressão, Alma e Personalidade

- Status: Aceita
- Data: 2026-12-06

## Contexto

A decisão [0011](0011-reducao-por-indicador.md) deixou cada indicador declarar a própria política e fixou a soma integral do nome. A aprovação humana escolheu a mesma política para Expressão, Alma e Personalidade. Caminho de Vida, dia, ciclos, pináculos e desafios não entram aqui. O motor não passa a `approved` por esta decisão.

## Decisão

Expressão, Alma e Personalidade usam, cada um sobre a própria soma integral, a política `mestre-11-22-33`.

A Expressão soma todas as letras do nome integral de nascimento. A Alma soma somente as vogais. A Personalidade soma somente as consoantes. O inventário está na decisão [0015](0015-inventario-de-vogais.md). Não há redução por palavra. Não há parada no meio do nome: 11, 22 ou 33 só contam quando são a soma integral ou um passo da redução dessa soma.

A redução parte da soma original. Enquanto o valor for maior que 9 e não for 11, 22 nem 33, ele é substituído pela soma dos seus dígitos decimais. Cada valor sucessivo é uma etapa aplicada.

- Se o valor final é 11, 22 ou 33, esse valor é o resultado e é o mestre. A raiz, 2, 4 ou 6, fica registrada e não é aplicada.
- Se o valor final é um dígito de 1 a 9, esse dígito é o resultado. Não há mestre nem raiz não aplicada.
- 10, 12, 13, 14, 16, 19, 44 e qualquer outro inteiro fora de 11, 22 e 33 seguem reduzindo. Não são resultado apresentado.

Os estados de cada indicador são os da decisão [0017](0017-estados-dos-indicadores-do-nome.md).

| Identificador | Leitura | Quando |
| --- | --- | --- |
| `rejected` | recusado | A entrada inteira é inválida. Os três indicadores ficam neste estado. Não há número |
| `incomplete` | incompleto | Falta a classe de algum Y. Não há soma. A Expressão de uma entrada válida não fica neste estado |
| `empty` | vazio | A classificação terminou e o indicador não tem letra. Não se grava 0 nem 9. A Expressão de uma entrada válida não fica neste estado |
| `calculated` | calculado | A conta terminou. O resultado pode ser um dígito, com ou sem etapas, ou 11, 22 ou 33 preservados |

`calculated` não significa que o número foi reduzido a um dígito. A política `mestre-11-22-33` continua a mesma. O resultado final é o número apresentado, inclusive quando um mestre foi preservado.

A trilha de um indicador `calculated` guarda a soma original, as etapas aplicadas, a raiz não aplicada quando houver mestre, o resultado, o mestre quando houver, e a versão da metodologia. `empty`, `incomplete` e `rejected` ficam sem número. O nome normalizado e as classes de Y tornam a conta reproduzível.

## Consequências

P7, P8 e P9 ficam resolvidas. P4 continua parcial: a mesma lista não foi escolhida para Caminho de Vida, pináculos, desafios nem ciclos, e um mestre que entre numa soma seguinte continua sem regra.

13, 14, 16 e 19 permanecem na trilha quando forem soma ou etapa. Não viram capítulo do Mapa por esta decisão. O texto do mestre, da raiz e do vazio continua em P18.

Esta decisão não libera o motor e não implementa cálculo.

## Nomenclatura

O estado que esta decisão chamou de Reduzido passa a ser `calculated`, na decisão [0017](0017-estados-dos-indicadores-do-nome.md). A conta de 11, 22 e 33 não muda.
