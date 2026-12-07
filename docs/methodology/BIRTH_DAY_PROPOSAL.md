# Proposta — dia de nascimento

Status: **aceita em 2026-12-07**. Decisão [0020](../decisions/0020-dia-de-nascimento.md). O motor permanece `pending`. Nenhum cálculo foi implementado. O status geral da metodologia não muda com este arquivo.

O checklist foi aprovado. O corpo abaixo permanece como análise. A escolha aprovada é o Dia de Nascimento independente, com parada em 11 e 22, sem 33, dia original só como origem, e trilha com a sequência ordenada de operações matemáticas. As contas conferidas continuam válidas.

## O que já está fechado

Este arquivo não reabre:

- A data válida. Calendário gregoriano proléptico, forma `YYYY-MM-DD`, ano de `0001` a `9999`. [0018](../decisions/0018-data-de-nascimento.md).
- O Caminho de Vida. O dia é reduzido até 11, 22, 33 ou um algarismo, e esse valor entra na soma. [0019](../decisions/0019-caminho-de-vida.md).
- Expressão, Alma e Personalidade. A política delas não se transfere. [0016](../decisions/0016-reducao-expressao-alma-personalidade.md).
- 13, 14, 16 e 19 não são capítulo do Mapa no nome nem no Caminho.
- Os estados `empty`, `incomplete`, `calculated` e `rejected` nomeiam os indicadores do nome. [0017](../decisions/0017-estados-dos-indicadores-do-nome.md). O dia não herda esse vocabulário por este arquivo.

Data incompleta ou inválida não produz Caminho e não invalida o nome. O dia de nascimento, se for aprovado, lê o dia de uma data já aceita. Não valida o calendário de novo. `1900-02-29` não tem dia de nascimento, porque a data não entra. `2000-02-29` tem dia 29.

## Duas leituras do mesmo inteiro

O dia de calendário é o inteiro de 1 a 31 gravado em `YYYY-MM-DD`. O número numerológico do nascimento é o que a política deste indicador fizer com esse inteiro.

São papéis diferentes. O dia 22 de `1987-01-22` é o dia de calendário. O Caminho dessa data é 3. O componente do dia, dentro do Caminho já aceito, parou em 22.

## Indicador independente

O Dia de Nascimento é um indicador próprio. A finalidade dele é o dia do mês. A finalidade do Caminho de Vida é a soma do dia, do mês e do ano já reduzidos.

O resultado recomendado deste indicador coincide, nos dias de 1 a 31, com o componente do dia que a ADR 0019 já grava. Essa coincidência não torna os dois indicadores o mesmo cálculo e não faz P10 herdar as regras de P6. O Caminho reduz também o mês e o ano, soma os três valores e pode parar em 33. O Dia de Nascimento não faz nenhuma dessas operações.

Um dia válido nunca é 33. O maior é 31. A lista do Caminho inclui 33 porque a soma dos três componentes pode ser 33, como em `2018-11-29`. Incluir 33 na lista do dia não muda nenhum dia de 1 a 31. A proposta não inclui 33.

## O que as escolas publicam

Não há um procedimento único.

O material atual de Hans Decoz, em worldnumerology.com, diz as três coisas ao mesmo tempo. O dia de nascimento é o dia em que a pessoa nasceu. Esse dia é lido como número de dois algarismos e como redução. O 29 reduz a 11, e ele trata esse 11 como mestre no dia de nascimento. O 11 e o 22 do calendário também ficam mestres nesse indicador central. Nos ciclos, no ano pessoal e na maior parte das outras contas, o mesmo texto reduz o dia 11 a 2 e o dia 22 a 4. A exceção que ele nomeia são o Caminho de Vida e o dia de nascimento. Além disso, ele publica um texto para cada dia de 1 a 31. O 15 e o 24 reduzem os dois a 6, e ele diz que os dois algarismos guardam talentos que o 6 sozinho não mostra. 13, 14, 16 e 19 são, para ele, dívidas cármicas. O Mapa deste produto não tem esses capítulos.

A leitura já registrada neste repositório sobre Matthew Oliver Goodwin, *Numerology: The Complete Guide*, 1981, é que ele conserva 11 e 22. Esta proposta não releu o livro e não lhe atribui uma página do dia de nascimento.

Outras calculadoras reduzem todo dia a um algarismo, inclusive 11, 22 e 29. Outras apresentam só o dia de 1 a 31, com um texto por dia, e não reduzem na face do relatório.

Nenhuma dessas práticas é consenso.

## Quatro convenções

| Convenção | O que apresenta | 11 e 22 | 29 |
| --- | --- | --- | --- |
| Calendário | O inteiro de 1 a 31 | Ficam 11 e 22 porque são o dia, sem uma regra de mestre | 29 |
| Plena | Um algarismo de 1 a 9 | 2 e 4 | 2, pela etapa 11 |
| Para em 11 e 22 | 11, 22 ou um algarismo | O dia 11 e o dia 22 são o resultado. A raiz fica registrada | 11. A raiz 2 fica registrada |
| Para em 11, 22 e 33 | A mesma conta da linha anterior, neste indicador | Igual | Igual. 33 não ocorre |

A redução, quando existe, parte do dia. Enquanto o valor for maior que 9 e não estiver na lista daquela convenção, troca-se pela soma dos algarismos.

## Os nove dias

| Dia | Calendário | Plena | Para em 11 e 22 | Para em 11, 22 e 33 |
| --- | --- | --- | --- | --- |
| 1 | 1 | 1 | 1 | 1 |
| 9 | 9 | 9 | 9 | 9 |
| 11 | 11 | 2 | 11, raiz 2 | 11, raiz 2 |
| 13 | 13 | 4 | 13 → 4 | 13 → 4 |
| 19 | 19 | 19 → 10 → 1 | 19 → 10 → 1 | 19 → 10 → 1 |
| 22 | 22 | 4 | 22, raiz 4 | 22, raiz 4 |
| 29 | 29 | 29 → 11 → 2 | 29 → 11, raiz 2 | 29 → 11, raiz 2 |
| 30 | 30 | 3 | 3 | 3 |
| 31 | 31 | 4 | 4 | 4 |

14 segue 5. 16 segue 7. Nenhum desses compostos é 11, 22 ou 33.

As duas últimas colunas são iguais em todo dia de 1 a 31. 33 não separa este indicador. Separa o Caminho, quando a soma dos componentes chega a 33.

O dia 13 e o dia 31 terminam em 4 na redução. O dia 22 também tem raiz 4, e só permanece 22 se a política parar nele. O dia 30 e o dia 3 terminam em 3. O dia original é o que distingue esses pares. O resultado reduzido, sozinho, não distingue.

## Relação com o Caminho de Vida

A relação é de vizinhança, não de subordinação. O componente do dia já aceito no Caminho usa a parada 11, 22 e 33. Nos dias de 1 a 31, esse componente coincide com a coluna «para em 11 e 22». O resultado do Caminho é outra conta: soma esse dia com o mês e o ano reduzidos. Aprovar a coincidência do inteiro não aprova transferir a lista, a soma nem a finalidade.

| Data já válida | Dia de calendário | Componente do dia no Caminho | Caminho, ADR 0019 |
| --- | --- | --- | --- |
| `1987-01-22` | 22 | 22 | 22 + 1 + 7 = 30 → 3 |
| `2018-11-29` | 29 | 11 | 11 + 11 + 11 = 33 |
| `1950-01-04` | 4 | 4 | 11 |
| `2016-01-19` | 19 | 1 | 1 + 1 + 9 = 11 |

`2016-01-19`: o ano 2016 reduz a 9. O dia 19 reduz a 1 na política já aceita do componente. A soma 11 é o Caminho. O dia de calendário 19 não é o Caminho.

Se o capítulo do dia mostrasse a redução plena, `1987-01-22` diria 4 no dia e usaria 22 na soma do Caminho. `2018-11-29` diria 2 no dia e usaria 11 na soma. O relatório trataria o mesmo inteiro de dois modos.

Se o capítulo mostrasse só o calendário, `2018-11-29` diria 29 no dia e 11 no componente do Caminho. O 11 deixaria de aparecer no capítulo do dia.

## O que cada convenção faz ao Mapa

A interpretação continua em P18. Esta proposta não escreve texto.

| Convenção | Consequência |
| --- | --- |
| Só o calendário | Há 31 números possíveis. 13, 19, 29, 30 e 31 viram resultado apresentado. 13 e 19 ganhariam presença de capítulo, o que o nome e o Caminho não fizeram. 29 não mostra o 11 |
| Só a redução plena | O capítulo cabe em 1 a 9. O dia 22 da data de referência aparece como 4, enquanto a soma do Caminho usou 22. O dia 29 aparece como 2, enquanto a soma usou 11 |
| Parar em 11 e 22, e guardar o dia como origem | Há um resultado: 1 a 9, 11 ou 22. O dia 29 resulta em 11. O dia 13 resulta em 4. O dia original permanece na trilha. O número coincide com o componente do dia já gravado no Caminho, sem herdar a soma nem o 33 |
| Parar em 11, 22 e 33 | O resultado dos dias é o mesmo da linha anterior. A lista ficaria igual à do Caminho por cópia, sem um dia em que 33 mude a conta |
| Dois resultados, o dia e a redução | É o que o texto de Decoz descreve ao ler o dia nos dois planos. No produto, o dia original passaria a ser um segundo resultado. Esta proposta não faz isso |

## Recomendação

A recomendação foi aceita em 2026-12-07, na decisão [0020](../decisions/0020-dia-de-nascimento.md). O texto abaixo é o que foi submetido.

O Dia de Nascimento é independente do Caminho de Vida. Tem um resultado principal. A redução parte do dia do mês e continua até 11, 22 ou um algarismo de 1 a 9. 11 e 22 são o resultado principal quando aparecem. 33 não entra na lista. 13, 14, 16, 19 e qualquer outro inteiro fora de 11 e 22 seguem até um algarismo.

A raiz secundária é a raiz do mestre, 2 ou 4. Fica registrada e não substitui o resultado principal. Nos outros indicadores do repositório, o mesmo papel se chama raiz não aplicada. O nome «raiz secundária» vale nesta proposta.

| Dia | Resultado principal | Raiz secundária |
| --- | --- | --- |
| 11 | 11 | 2 |
| 22 | 22 | 4 |
| 29 | 11 | 2 |
| 31 | 4 | não há |

`1987-01-22` teria resultado principal 22, raiz secundária 4, e o Caminho continuaria 3. Os dois números respondem a perguntas diferentes.

### Dia original

O dia original de calendário permanece armazenado como dado de origem. Pode ser considerado contexto editorial na interpretação futura. P18 é quem decide esse uso.

No MVP desta proposta:

- não constitui um segundo indicador numerológico
- não gera um segundo resultado
- não recebe interpretação independente

O dia 11 e o dia 29 podem ter o mesmo resultado principal, 11. A trilha conserva 11 num caso e 29 no outro. O resultado igual não apaga a origem.

13, 14, 16, 19, 10, 30 e 31 também permanecem na trilha e não são o resultado principal.

### Trilha

Quando a data foi aceita, a trilha do Dia de Nascimento guarda, em separado:

- a data de nascimento de origem
- o dia de calendário extraído
- a sequência ordenada de operações matemáticas executadas, registrando cada redução e seu respectivo resultado intermediário, quando houver
- o resultado principal
- a raiz secundária, quando o resultado principal for 11 ou 22
- a indicação de que um mestre foi preservado, quando o resultado principal for 11 ou 22
- a versão da metodologia

Cada redução da sequência registra o valor que produziu. Quando esse valor ainda não é a parada, ele fica como resultado intermediário. O resultado principal é o valor em que a sequência para. O resultado intermediário não substitui o resultado principal.

O formato do identificador de versão continua em P20. Com esses campos, a mesma data e a mesma versão refazem o resultado. A trilha do Caminho não substitui esta.

Dia 29:

- Entrada: 29.
- Sequência ordenada de operações matemáticas: 2 + 9 = 11.
- Resultado intermediário: não há. A única redução para em 11.
- Resultado principal: 11.
- Raiz secundária: 2.
- Mestre preservado: 11.

Dia 22:

- Entrada: 22.
- Sequência ordenada de operações matemáticas: nenhuma. 22 já é parada. Não há redução nem resultado intermediário.
- Resultado principal: 22.
- Raiz secundária: 4.
- Mestre preservado: 22.

Dia 13:

- Entrada: 13.
- Sequência ordenada de operações matemáticas: 1 + 3 = 4.
- Resultado intermediário: não há. A redução para em 4.
- Resultado principal: 4.
- Raiz secundária: não há.
- 13 não é preservado como resultado numerológico.

O dia 19 tem a sequência ordenada de operações matemáticas 1 + 9 = 10, depois 1 + 0 = 1. A primeira redução registra o resultado intermediário 10. O resultado principal é 1. 19 e 10 não são preservados.

P11 a P17 não recebem fórmula por esta proposta. P18 não recebe texto. Recebe, apenas, a reserva do dia original como contexto editorial futuro.

## Checklist aprovado em 2026-12-07

1. O Dia de Nascimento é um indicador independente. Não herda as regras do Caminho de Vida. A coincidência com o componente do dia não une as finalidades.
2. O indicador lê o dia inteiro de uma data já aceita pela ADR 0018. Não valida o calendário outra vez.
3. Data incompleta ou inválida não produz dia de nascimento e não invalida os indicadores do nome.
4. A redução para em 11 e 22, ou num algarismo de 1 a 9. 33 não faz parte da lista deste indicador.
5. O dia 11 tem resultado principal 11 e raiz secundária 2. O mestre fica preservado.
6. O dia 22 tem resultado principal 22 e raiz secundária 4. O mestre fica preservado.
7. O dia 29 tem resultado principal 11 e raiz secundária 2. A sequência ordenada de operações matemáticas é 2 + 9 = 11. Não há resultado intermediário além dessa parada. O mestre fica preservado.
8. O dia 13 tem a sequência ordenada de operações matemáticas 1 + 3 = 4. Não há resultado intermediário. O resultado principal é 4. 13 não é preservado.
9. 14, 16, 19 e os demais inteiros fora de 11 e 22 seguem até um algarismo. Não viram capítulo.
10. O dia original fica armazenado como dado de origem. Não é um segundo indicador, não gera um segundo resultado e não recebe interpretação independente no MVP. O uso editorial fica para P18. Dias com o mesmo resultado principal, como 11 e 29, conservam origens diferentes na trilha.
11. A trilha guarda a data de origem, o dia extraído, a sequência ordenada de operações matemáticas, com cada redução e o respectivo resultado intermediário quando houver, o resultado principal, a raiz secundária quando houver, a preservação do mestre quando houver, e a versão da metodologia.
12. P11 a P17 continuam sem fórmula. P18 não recebe o texto deste indicador por esta proposta.

## Fora desta proposta

A fundamentação histórica permanece no corpo deste arquivo, como análise da recomendação submetida. A decisão foi formalizada pela ADR [0020](../decisions/0020-dia-de-nascimento.md).

Continuam fora do que esta proposta executa:

- Implementar cálculo ou liberar o motor.
- Mudar `METHODOLOGY_STATUS`.
- Definir ciclos, pináculos, desafios, ano pessoal, mês pessoal, trimestre, vigência ou interpretação.
- Alterar as ADR 0016, 0018 e 0019.
