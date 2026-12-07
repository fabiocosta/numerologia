# 0017. Estados dos indicadores do nome

- Status: Aceita
- Data: 2026-12-06

## Contexto

A decisão [0016](0016-reducao-expressao-alma-personalidade.md) chamou de Reduzido o indicador cuja conta já terminou. Esse nome diz que o número foi reduzido a um dígito. 11, 22 e 33 são preservados, e um resultado que já é um dígito não passa por etapa de redução. O estado precisava de outro nome. As regras matemáticas não mudam. O motor não passa a `approved` por esta decisão.

## Decisão

Expressão, Alma e Personalidade usam quatro estados. O identificador é estável. O nome em português é só a leitura.

| Identificador | Leitura | Quando |
| --- | --- | --- |
| `empty` | vazio | A entrada é válida, a classificação terminou e o indicador não tem letra. Não se grava 0 nem 9 |
| `incomplete` | incompleto | A entrada é válida e falta a classe de algum Y. Não há soma |
| `calculated` | calculado | A conta do indicador terminou. O resultado pode ser um dígito de 1 a 9, com ou sem etapas de redução, ou 11, 22 ou 33 preservados |
| `rejected` | recusado | A entrada é inválida. Não há soma, etapa, resultado nem mestre |

`rejected` vale para os três indicadores ao mesmo tempo, porque a entrada inteira foi recusada. `empty` e `incomplete` são de cada indicador. A Expressão de uma entrada válida não fica `empty` nem `incomplete`.

`calculated` não afirma que houve redução a um dígito. `Héctor` tem Expressão 33, Alma 11 e Personalidade 22, e os três estados são `calculated`.

O campo do snapshot que guarda o número apresentado continua sendo o resultado final. Ele pode ser um mestre preservado. Não é o nome do estado.

## Consequências

A decisão 0016 permanece a regra matemática. Onde ela diz Reduzido, leia-se `calculated`.

O modelo de dados registra os quatro identificadores como vocabulário do resultado futuro. Não cria coluna nem tabela.

Esta decisão não libera o motor e não implementa cálculo.
