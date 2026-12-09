# Redução e números mestres

Status: **estrutura aceita em 2026-12-06**. Expressão, Alma e Personalidade têm política aceita na ADR [0016](../decisions/0016-reducao-expressao-alma-personalidade.md). Nada disto foi aplicado ao motor. A estrutura geral está na ADR [0011](../decisions/0011-reducao-por-indicador.md).

Aceito:

- 11, 22 e 33 podem ser preservados só quando a política daquele indicador permitir.
- Não há preservação automática em todas as etapas.
- Cada indicador declara a própria política. Expressão, Alma e Personalidade usam `mestre-11-22-33` sobre a soma integral, pela ADR [0016](../decisions/0016-reducao-expressao-alma-personalidade.md). O Caminho de Vida usa a montagem por componentes, pela ADR [0019](../decisions/0019-caminho-de-vida.md). Os Ciclos de Vida têm a própria lista, pela ADR [0021](../decisions/0021-ciclos-de-vida.md): 11 e 22 permanecem, 33 segue para 6. Os Pináculos têm a própria lista, pela ADR [0022](../decisions/0022-pinaculos.md): 11, 22 e 33 permanecem nos componentes e nos resultados, e o Caminho mestre é reduzido só na duração. Os Desafios têm a própria lista, pela ADR [0023](../decisions/0023-desafios.md): mês, dia e ano viram um dígito antes da diferença absoluta, e 11, 22 e 33 também. O Ano Pessoal tem a própria lista, pela ADR [0026](../decisions/0026-ano-pessoal.md): a soma integral segue até um dígito, e 11, 22 e 33 também. O Mês Pessoal e o Dia Pessoal têm a própria lista, pela ADR [0027](../decisions/0027-mes-pessoal-e-dia-pessoal.md): a soma longa segue até um dígito, e 11, 22 e 33 também. Dezembro entra como 12 nessa trilha.
- No nome, todas as letras são somadas antes da redução. A redução independente por palavra está recusada.
- O snapshot guarda soma original, etapas aplicadas, raiz não aplicada quando houver mestre, resultado reduzido, mestre preservado quando aplicável, e versão da metodologia.

A redução teosófica descrita abaixo continua a operação de somar dígitos. Para Expressão, Alma e Personalidade ela para em 11, 22 e 33. Não é, sozinha, a política dos indicadores ainda pendentes.

O nome de referência e a data de referência estão calculados em [TEST_CASES.md](TEST_CASES.md). Onde o caso de referência não separa duas regras, o arquivo usa uma ilustração numerada e diz isso.

## Redução teosófica

Questão. O que significa reduzir um inteiro positivo?

Operação publicada, aqui chamada redução teosófica plena: somar os dígitos decimais, e repetir, até restar um dígito de 1 a 9.

Exemplos da operação, ainda sem mestre:

| Entrada | Passos | Dígito |
| --- | --- | --- |
| 24 | 2 + 4 | 6 |
| 16 | 1 + 6 | 7 |
| 13 | 1 + 3 | 4 |
| 53 | 5 + 3 | 8 |
| 1987 | 1 + 9 + 8 + 7 = 25; 2 + 5 | 7 |
| 22 | 2 + 2 | 4 |
| 11 | 1 + 1 | 2 |
| 33 | 3 + 3 | 6 |
| 29 | 2 + 9 = 11; 1 + 1 | 2 |

Vantagem: uma só função, fácil de testar, o mesmo resultado para qualquer posição.
Limitação: apaga 11, 22 e 33, que parte da corrente pitagórica moderna conserva.

Proposta. A redução teosófica plena existe como operação nomeada. Ela não é, por si, a regra de todos os cálculos.

## Preservação de 11

11 aparece de dois jeitos: como soma de dígitos (29 → 11, 38 → 11) ou como componente já escrito (dia 11, mês 11).

Alternativas.

| Alternativa | Efeito |
| --- | --- |
| Reduzir 11 a 2 | Toda posição fica em 1–9. Some a chave de interpretação 11 |
| Conservar 11 e anotar a raiz 2 | O número apresentado é 11. Cálculos seguintes precisam dizer se carregam 11 ou 2 |
| Conservar 11 só no resultado final, e reduzir os componentes antes | Um 11 intermediário pode desaparecer antes da soma final |

No caso de referência, nenhuma soma do nome é 11. `SANTOS` soma 16, não 11. A data tem dia 22, não 11. Este caso não testa a preservação de 11.

`MARIA`, na ilustração do hífen, tem vogais A1 I9 A1 = 11. Se a Alma for a soma de todas as letras de `Ana-Maria`, as vogais somam 13, e o 11 da palavra não é o resultado. Se a política reduzir a palavra e conservar o mestre, `MARIA` contribui com 11 para o passo seguinte.

Proposta. 11 é candidato a mestre. Cada cálculo diz se pode parar nele. Não há preservação automática em toda soma parcial.

## Preservação de 22

22 é, ao mesmo tempo, um dia de calendário possível e uma soma (19 + 3, ou 2 + 9 + 8 + 3 no ano de 1948, exemplo clássico de ano que cai em 22).

No caso de referência o dia é 22. Isso não torna o Caminho de Vida 22.

| Tratamento do dia 22 | Dia apresentado | Soma com mês 1 e ano reduzido 7 |
| --- | --- | --- |
| Conservar 22 | 22, raiz 4 | 22 + 1 + 7 = 30 |
| Reduzir 22 no próprio dia | 4 | 4 + 1 + 7 = 12 |

30 reduz a 3. 12 reduz a 3. O dígito final coincide. O número do dia não coincide: 22 ou 4. A data de referência distingue o dia de nascimento. Não distingue o dígito final dessa soma de componentes.

Proposta, neste arquivo. 22 é candidato a mestre, com a mesma ressalva do 11: a posição manda. O dia 22 não herda sozinho a política do Caminho de Vida. As duas escolhas foram feitas depois, em separado: o Caminho na ADR [0019](../decisions/0019-caminho-de-vida.md) e o Dia de Nascimento na ADR [0020](../decisions/0020-dia-de-nascimento.md).

## Preservação de 33

33 não cabe num dia de calendário (o máximo é 31) nem num mês. Só aparece como soma.

É o mestre mais disputado. Há escolas que conservam 11 e 22 e reduzem 33 a 6. Há escolas que conservam os três e anotam 33/6. Há escolas que não conservam nenhum.

Ilustração, não é a data de referência: 29/11/2018.

| Peça | Conservando 11 | Reduzindo a um dígito |
| --- | --- | --- |
| Dia 29 | 11 | 2 |
| Mês 11 | 11 | 2 |
| Ano 2018 = 2 + 0 + 1 + 8 | 11 | 2 |
| Soma | 33 | 6 |

Se 33 for mestre, essa soma para em 33. Se só 11 e 22 forem mestres, 33 segue para 6. A data de referência não produz 33 em nenhuma das somas conferidas.

Proposta. Tratar 33 como candidato opcional, não como consequência de ter aceitado 11 e 22. O checklist separa os três. Dia de nascimento não oferece 33. Personalidade, Expressão, Alma e somas de data podem oferecer.

## Números compostos

Número composto, neste arquivo, é a soma antes da última redução: 53, 30, 23, 17, 16, 13, 25, 12.

Parte da literatura pitagórica destaca 13, 14, 16 e 19 como dívidas cármicas, escritas 13/4, 14/5, 16/7 e 19/1. O Mapa descrito no produto não lista esses temas. `FABIO` soma 24 e as vogais de `FABIO` somam 16. O 16 apareceria numa trilha. Ele não é, hoje, um capítulo do relatório.

Alternativas.

| Alternativa | Vantagem | Limitação |
| --- | --- | --- |
| Mostrar só o dígito ou o mestre final | O catálogo de interpretação fica menor | A pessoa não vê por que 53 virou 8 |
| Guardar o composto na trilha e interpretar só o final | A conta é auditável sem criar tema novo | P19 ainda precisa tornar a trilha obrigatória |
| Interpretar também 13, 14, 16 e 19 | Cobre uma escola publicada | Amplia o produto além do Mapa descrito |

Proposta. Guardar os compostos na trilha do exemplo e, no futuro, no relatório. Não criar tema de interpretação para eles nesta proposta. 10, 20, 30 e os demais compostos que não sejam 11, 22 ou 33 seguem reduzindo.

## Reduções intermediárias

Há pelo menos quatro lugares em que a literatura reduz, e eles não são equivalentes.

1. Soma corrente, letra a letra, parando se passar por um mestre.
2. Fim de cada palavra, depois soma das palavras.
3. Fim do nome inteiro, uma só vez.
4. Fim de cada componente da data (dia, mês, ano), depois soma dos componentes.

A soma corrente depende da ordem das letras. `YOLANDA` passa por 22 e termina em 27. `CONCEICAO` passa por 22 e termina em 41. Congelar no meio tornaria um anagrama outro número. Isso não é uma propriedade desejável da Expressão, que é soma de letras.

Proposta. Não há parada no meio da palavra. As fronteiras permitidas, se a política as usar, são: fim da palavra, fim do nome, fim do dia, fim do mês e fim do ano.

### Soma única e soma por palavra

As duas são publicadas. Decoz reduz cada nome do nome completo e depois soma esses resultados, conservando mestre. Outras leituras somam todas as letras e reduzem no fim.

`Fabio Santos Costa`:

| Fronteira | Expressão | Alma | Personalidade |
| --- | --- | --- | --- |
| Todas as letras | 53 → 8 | 30 → 3 | 23 → 5 |
| Cada palavra, depois a soma | 6 + 7 + 4 = 17 → 8 | 7 + 7 + 7 = 21 → 3 | 8 + 9 + 6 = 23 → 5 |

Os finais coincidem. Os intermediários não. Coincidência neste nome não é prova de que as fronteiras sejam iguais.

Ilustração numérica, sem atribuir um nome real: uma parte soma 29 e a outra soma 9.

| Fronteira | Se 11 é mestre | Se nada é mestre |
| --- | --- | --- |
| Soma única 38 | 38 → 11 | 38 → 11 → 2 |
| Por parte: 29 vira 11, mais 9 | 11 + 9 = 20 → 2 | 2 + 9 = 11 → 2 |

Com mestre conservado nas duas fronteiras, o resultado é 11 numa e 2 na outra.

Decisão aceita em [0011](../decisions/0011-reducao-por-indicador.md). Expressão, Alma e Personalidade somam todas as letras do nome antes de reduzir. A recomendação anterior, de reduzir cada palavra e só então somar, está recusada.

No caso de referência os finais 8, 3 e 5 coincidem nas duas fronteiras se a tabela proposta for usada e se 17, 21, 30 e 53 não forem mestres. A coincidência não reabre a fronteira. O resultado do produto, quando a política daquele indicador existir, parte da soma integral: 53, 30 e 23. As somas 17 e 21 não são o resultado.

A ilustração 29 + 9 mostra por que a regra recusada mudaria um mestre: a soma única pode parar em 11 e a soma por partes pode seguir para 2. Esse desencontro não é mais uma alternativa do produto. Um teste de implementação deve falhar se o nome for reduzido palavra a palavra.

## Preservar não é o mesmo que reduzir

Preservar 22 significa apresentar 22 e carregar 22 para uma soma posterior que a política mande carregar. Reduzir 22 significa apresentar 4 e carregar 4.

A raiz não substitui o mestre na apresentação. Escolas que escrevem 22/4 estão anotando as duas coisas. O catálogo de interpretação, em P18, terá de dizer se a chave é `22`, `4` ou o par. Esta proposta não escolhe o texto. Ela só impede que a implementação guarde um e mostre o outro sem estar escrito.

Carregar o mestre para a soma seguinte também não é automático. Há cálculos em que a literatura reduz o mestre antes de usá-lo. Nos Desafios, a ADR [0023](../decisions/0023-desafios.md) reduz 11, 22 e 33 a um dígito antes da diferença absoluta. No Ano Pessoal, a ADR [0026](../decisions/0026-ano-pessoal.md) reduz 11, 22 e 33 até um dígito na soma integral. No Mês Pessoal e no Dia Pessoal, a ADR [0027](../decisions/0027-mes-pessoal-e-dia-pessoal.md) faz o mesmo na soma longa. Essas listas não passam aos outros indicadores. Nos Pináculos, a ADR [0022](../decisions/0022-pinaculos.md) carrega o resultado preservado de P1 e de P2 para P3, e reduz o Caminho mestre só na subtração da duração. “Mestre” sem a posição continua uma frase incompleta.

| Política nomeada | O que faz |
| --- | --- |
| `plena` | Redução teosófica até 1–9. Não conserva 11, 22 nem 33 |
| `mestre-11-22` | Para em 11 e 22. 33 segue até um dígito |
| `mestre-11-22-33` | Para em 11, 22 e 33 |
| `fronteira` | Diz onde a política é aplicada. Para o nome, a fronteira da soma já está aceita: o nome inteiro, não a palavra |

Uma posição do relatório ainda precisa da própria política de parada quando não for Expressão, Alma, Personalidade, Caminho de Vida, Dia de Nascimento, Ciclos de Vida, Pináculos, Desafios, Ano Pessoal, Mês Pessoal nem Dia Pessoal. O recorte do trimestre, na ADR [0028](../decisions/0028-recorte-do-trimestre.md), não é número e não tem política de parada. O Dia de Nascimento já possui política formalizada pela ADR [0020](../decisions/0020-dia-de-nascimento.md). Os Ciclos de Vida já possuem política formalizada pela ADR [0021](../decisions/0021-ciclos-de-vida.md). Os Pináculos já possuem política formalizada pela ADR [0022](../decisions/0022-pinaculos.md). Os Desafios já possuem política formalizada pela ADR [0023](../decisions/0023-desafios.md): a redução vai até um dígito, inclusive 11, 22 e 33. O Ano Pessoal já possui política formalizada pela ADR [0026](../decisions/0026-ano-pessoal.md): a soma integral vai até um dígito, inclusive 11, 22 e 33. O Mês Pessoal e o Dia Pessoal já possuem política formalizada pela ADR [0027](../decisions/0027-mes-pessoal-e-dia-pessoal.md): a soma longa vai até um dígito, inclusive 11, 22 e 33. P4 continua parcial porque dívidas cármicas e a soma seguinte fora dos indicadores já decididos continuam em aberto. A política de números mestres em somas seguintes, fora do Caminho de Vida, dos Pináculos, dos Desafios, do Ano Pessoal, do Mês Pessoal e do Dia Pessoal, continua pendente. Exemplo não aceito, e incompatível com a ADR 0011: Alma reduzida por palavra. A política aceita dos três indicadores do nome é `mestre-11-22-33` sobre a soma integral, na ADR [0016](../decisions/0016-reducao-expressao-alma-personalidade.md). A do Caminho de Vida é a montagem por componentes, na ADR [0019](../decisions/0019-caminho-de-vida.md).

## Regras por cálculo

A fronteira do nome está aceita. A coluna de Expressão, Alma e Personalidade está aceita. Nenhuma linha abaixo autoriza implementar o indicador enquanto o motor estiver `pending`.

| Cálculo | O que já está aceito | Política de 11, 22 e 33 |
| --- | --- | --- |
| Expressão | Soma integral de todas as letras do nome de nascimento. A classe do Y não altera o conjunto | Aceita: `mestre-11-22-33`. [0016](../decisions/0016-reducao-expressao-alma-personalidade.md) |
| Alma | Soma integral das vogais. Y só entra se a pessoa confirmar. Sem vogal, resultado vazio | Aceita: a mesma lista, sobre as vogais |
| Personalidade | Soma integral das consoantes. W entra no MVP. Y só entra se a pessoa confirmar. Sem consoante, resultado vazio | Aceita: a mesma lista, sobre as consoantes |
| Dia de nascimento | O dia de uma data já aceita. Redução até 11, 22 ou um algarismo. 33 não entra. O dia original não é um segundo resultado. [0020](../decisions/0020-dia-de-nascimento.md) | Aceita para este indicador. Não passa ao Caminho nem a pináculos, desafios, ciclos, ano pessoal ou mês pessoal |
| Caminho de Vida | Montagem por componentes. Dia, mês e ano são reduzidos até 11, 22, 33 ou um dígito. A soma usa o valor preservado e reduz pela mesma regra. [0019](../decisions/0019-caminho-de-vida.md) | Aceita para este indicador. Não passa a pináculos, desafios, ciclos, ano pessoal nem mês pessoal |
| Ciclos de vida | Mês, dia e ano, cada um até 11, 22 ou um dígito. 33 segue para 6. A duração é a tabela da ADR [0021](../decisions/0021-ciclos-de-vida.md) | Aceita para este indicador. Não herda a lista do Caminho nem a do Dia de Nascimento. Não passa a pináculos, desafios, ano pessoal nem mês pessoal |
| Pináculos | Quatro somas, com mês, dia e ano reduzidos antes. P3 soma os resultados finais. A duração é `36 − d`, e o Caminho mestre vira 2, 4 ou 6 só nessa subtração. [0022](../decisions/0022-pinaculos.md) | Aceita para este indicador: 11, 22 e 33 permanecem no componente e no resultado. Não herda a lista dos Ciclos, em que 33 segue para 6. Não passa a desafios, ano pessoal nem mês pessoal |
| Desafios | Quatro diferenças absolutas. Mês, dia e ano viram um dígito antes da subtração. Zero é resultado. Não há desafio vigente por idade. [0023](../decisions/0023-desafios.md) e [0024](../decisions/0024-temporalidade-dos-desafios.md) | Aceita para este indicador: 11 → 2, 22 → 4 e 33 → 6. Essa lista não passa ao Caminho, aos Pináculos, ao ano pessoal nem ao mês pessoal |
| Ano pessoal | Soma integral de mês, dia e ano de referência, até um dígito. Não há Ano Pessoal vigente. A consulta a partir do ano de nascimento é restrição de produto. [0026](../decisions/0026-ano-pessoal.md) | Aceita para este indicador: `plena`, 11 → 2, 22 → 4 e 33 → 6. Essa lista não passa aos outros indicadores |
| Mês pessoal | Soma longa de mês e dia de nascimento, ano de referência e mês civil inteiro, até um dígito. Dezembro entra como 12. Não há vigente nem cúspide individual. [0027](../decisions/0027-mes-pessoal-e-dia-pessoal.md) | Aceita para este indicador: `plena`, 11 → 2, 22 → 4 e 33 → 6. Essa lista não passa aos outros indicadores |
| Dia pessoal | A soma longa do Mês Pessoal mais o dia civil inteiro, até um dígito. A data consultada segue a ADR [0018](../decisions/0018-data-de-nascimento.md). [0027](../decisions/0027-mes-pessoal-e-dia-pessoal.md) | Aceita para este indicador: a mesma lista do Mês Pessoal. 16 e 25 seguem reduzindo. O texto fica em P18 |
| Trimestre | Agrupa três Meses Pessoais. Não soma, não reduz e não tem número próprio. A pessoa escolhe o trimestre civil. [0028](../decisions/0028-recorte-do-trimestre.md) | Não há lista. Cada mês conserva a política da ADR [0027](../decisions/0027-mes-pessoal-e-dia-pessoal.md) |

### A data de referência não escolhe o Caminho de Vida

Data 22/01/1987. Ano: 1 + 9 + 8 + 7 = 25; 2 + 5 = 7. Mês 1. Dia 22.

| Ordem publicada | Conta | Dígito final | Composto visível |
| --- | --- | --- | --- |
| Componentes, dia 22 conservado | 22 + 1 + 7 = 30 | 3 | 30 |
| Componentes, dia 22 reduzido antes | 4 + 1 + 7 = 12 | 3 | 12 |
| Inteiros 22 + 1 + 1987 | 2010; 2 + 0 + 1 + 0 | 3 | 2010 |
| Todos os dígitos de 22011987 | 2+2+0+1+1+9+8+7 = 30 | 3 | 30 |

O dígito 3 se repete. Isso é propriedade desta data. A montagem aceita depois, na ADR [0019](../decisions/0019-caminho-de-vida.md), é a dos componentes com o dia 22 conservado: 30 → 3. As outras linhas não são o cálculo. Na ilustração 29/03/2006, conservar 11 nos componentes produz 11 + 3 + 8 = 22, e esse é o Caminho aceito. Reduzir o 11 antes produz 13 → 4, e esse caminho não é o resultado.

## O que a decisão de 2026-12-06 autorizou

- 11, 22 e 33 existem como mestres possíveis, cada um só dentro da política do indicador.
- A soma do nome é integral. A redução por palavra está recusada.
- O snapshot descrito na ADR 0011.

Não autorizou, naquela data, a política de parada de cada indicador. Expressão, Alma e Personalidade receberam essa política depois, na ADR [0016](../decisions/0016-reducao-expressao-alma-personalidade.md). O Caminho de Vida recebeu a montagem por componentes em 2026-12-07, na ADR [0019](../decisions/0019-caminho-de-vida.md). Os Ciclos de Vida receberam estrutura, redução e duração na mesma data, na ADR [0021](../decisions/0021-ciclos-de-vida.md). Os Pináculos receberam estrutura, redução e duração na mesma data, na ADR [0022](../decisions/0022-pinaculos.md). Os Desafios receberam estrutura e redução na mesma data, na ADR [0023](../decisions/0023-desafios.md). A apresentação temporal, sem desafio vigente, está na ADR [0024](../decisions/0024-temporalidade-dos-desafios.md). O motor permanece `pending`. Nenhuma dessas decisões implementa cálculo.

## Checklist

Aceito:

1. 11, 22 e 33 podem ser conservados somente onde a política do indicador disser.
2. Não há preservação automática em todas as etapas.
3. O nome é somado por inteiro, sem redução por palavra.
4. Soma original, etapas, raiz não aplicada quando houver mestre, resultado reduzido, mestre quando houver, e versão da metodologia ficam no snapshot.

Ainda aberto:

1. A redução teosófica plena como operação dos indicadores que ainda não têm política.
2. A política de parada dos indicadores que ainda não têm lista. O Mês Pessoal e o Dia Pessoal reduzem até um dígito, inclusive 11, 22 e 33, pela ADR [0027](../decisions/0027-mes-pessoal-e-dia-pessoal.md). O Ano Pessoal reduz até um dígito, inclusive 11, 22 e 33, pela ADR [0026](../decisions/0026-ano-pessoal.md). O Dia de Nascimento para em 11 e 22, pela ADR [0020](../decisions/0020-dia-de-nascimento.md). Os Ciclos de Vida param em 11 e 22, e 33 segue para 6, pela ADR [0021](../decisions/0021-ciclos-de-vida.md). Os Pináculos preservam 11, 22 e 33 no componente e no resultado, pela ADR [0022](../decisions/0022-pinaculos.md). Os Desafios reduzem 11, 22 e 33 antes da diferença, pela ADR [0023](../decisions/0023-desafios.md).
3. O que fazer com um mestre quando ele entra numa soma seguinte fora do Caminho de Vida, dos Pináculos, dos Desafios, do Ano Pessoal, do Mês Pessoal e do Dia Pessoal. No Caminho, o valor preservado entra na soma. Nos Pináculos, P3 soma os resultados finais preservados. Nos Desafios, o mestre já foi reduzido antes da subtração. No Ano Pessoal, no Mês Pessoal e no Dia Pessoal, a soma segue até um dígito. Expressão, Alma e Personalidade não têm essa soma.
4. O dia 22 do caso de referência entra na soma do Caminho como 22. O Dia de Nascimento dessa data é 22, com raiz secundária 4, pela ADR [0020](../decisions/0020-dia-de-nascimento.md). Nos Desafios, esse mesmo dia entra como 4, pela ADR [0023](../decisions/0023-desafios.md).
5. Dívidas cármicas 13, 14, 16 e 19 não foram incluídas no Mapa. No nome, no Caminho de Vida, no Dia de Nascimento, nos Ciclos de Vida, nos Pináculos e nos Desafios, esses compostos seguem reduzindo.
6. P15 foi formalizada na ADR [0027](../decisions/0027-mes-pessoal-e-dia-pessoal.md): soma longa, mês civil de 1 a 12 com dezembro como 12, dia civil inteiro, dígito de 1 a 9, sem vigente e sem cúspide individual. P16 foi formalizada na ADR [0028](../decisions/0028-recorte-do-trimestre.md): o trimestre civil agrupa três desses meses, sem soma e sem número próprio. P14 foi formalizada na ADR [0026](../decisions/0026-ano-pessoal.md): soma integral, dígito de 1 a 9, sem vigente e sem cúspide. P11 foi formalizada na ADR [0021](../decisions/0021-ciclos-de-vida.md). P12 foi formalizada na ADR [0022](../decisions/0022-pinaculos.md). P13 foi formalizada na estrutura matemática na ADR [0023](../decisions/0023-desafios.md). A temporalidade dos Desafios no MVP está na ADR [0024](../decisions/0024-temporalidade-dos-desafios.md): não há vigente por idade. A apresentação dos Pináculos está na ADR [0025](../decisions/0025-temporalidade-dos-pinaculos.md): há marcos de idade e não há Pináculo vigente.
