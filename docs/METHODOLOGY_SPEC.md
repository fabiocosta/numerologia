# Especificação metodológica

Status geral: **a metodologia não está aprovada por completo**. O motor permanece `pending`. Não há cálculo implementado.

Há regras aceitas de fonte do nome, de normalização, da tabela A–Z, de vogais e consoantes, de redução de Expressão, Alma e Personalidade, da data de nascimento, do Caminho de Vida, do Dia de Nascimento, dos Ciclos de Vida e dos Pináculos. Desafios continuam sem política. Este documento contém a regra dos três indicadores do nome, da data, do Caminho de Vida, do Dia de Nascimento, dos Ciclos de Vida e dos Pináculos. Não contém a fórmula dos indicadores ainda pendentes. O código em `src/domains/numerology/engine` recusa qualquer cálculo enquanto `METHODOLOGY_STATUS` for `pending`. Uma decisão aceita não autoriza implementar o indicador enquanto esse status for `pending`.

Quando uma regra for escolhida, ela entra aqui com a redação exata e ganha uma decisão em [decisions](decisions/README.md). Só depois disso o motor pode implementá-la, com testes que cubram a regra escrita — e não uma variação próxima.

## Decisões confirmadas

- A primeira família metodológica é a numerologia pitagórica. O identificador é `pythagorean`.
- O motor é determinístico: as mesmas entradas e a mesma versão produzem o mesmo resultado.
- O cálculo não escolhe texto. A interpretação mora em `numerology/interpretation`.
- Metodologia e cálculo terão versão. O esquema dessa versão ainda não foi escolhido.
- Um relatório só existe com o carimbo da metodologia e do cálculo usados.
- Nomes e datas que entrarem num relatório futuro precisam ser guardados já normalizados, para o resultado poder ser refeito. O nome original também é preservado. Ver [0008](decisions/0008-nome-de-nascimento.md).
- Astrologia não será calculada por este motor.
- O Mapa usa o nome completo de nascimento. Ver [0008](decisions/0008-nome-de-nascimento.md).
- Y vale 7. A classe de cada Y é confirmada pela pessoa, sem automação e sem IA. Ver [0009](decisions/0009-classificacao-do-y.md).
- No MVP, W é consoante. Alma ou Personalidade sem letra fica vazia. Ver [0010](decisions/0010-w-e-resultado-vazio.md).
- 11, 22 e 33 só são preservados se a política daquele indicador permitir. O nome é somado por inteiro, sem redução por palavra. Ver [0011](decisions/0011-reducao-por-indicador.md).
- A versão de cálculo segue NFD, remove marcas `Mn`, converte a maiúsculas sem expansão silenciosa e só aceita `A–Z` além dos separadores. Não usa NFKD. Ver [0012](decisions/0012-normalizacao-do-nome.md).
- A tabela pitagórica A–Z está aceita. W vale 5 e continua consoante no MVP. Ver [0013](decisions/0013-tabela-pitagorica.md).
- A, E, I, O e U são vogais. As outras letras A–Z são consoantes, fora o Y. A classe é ortográfica, letra por letra. Ver [0015](decisions/0015-inventario-de-vogais.md).
- Expressão, Alma e Personalidade preservam 11, 22 e 33. Os demais inteiros seguem até um dígito. A redução é a da soma integral. Ver [0016](decisions/0016-reducao-expressao-alma-personalidade.md).
- A data de nascimento usa o calendário gregoriano proléptico. A forma interna é `YYYY-MM-DD`, sem hora e sem fuso. No MVP, o ano vai de `0001` a `9999`. Ver [0018](decisions/0018-data-de-nascimento.md).
- O Caminho de Vida reduz dia, mês e ano em separado, preserva 11, 22 e 33 em cada componente e na soma, e soma os valores preservados. Ver [0019](decisions/0019-caminho-de-vida.md).
- O Dia de Nascimento é independente do Caminho. Reduz o dia até 11, 22 ou um algarismo. 33 não entra na lista. O dia original não é um segundo resultado. Ver [0020](decisions/0020-dia-de-nascimento.md).
- Os Ciclos de Vida são três: mês, dia e ano. 11 e 22 permanecem. 33 segue para 6. A duração é a tabela da decisão [0021](decisions/0021-ciclos-de-vida.md). O ciclo seguinte começa no aniversário da idade de transição. Em 29 de fevereiro, ano comum, começa em 1.º de março.
- Há quatro Pináculos: mês + dia, dia + ano, a soma desses dois resultados e mês + ano. 11, 22 e 33 permanecem nos componentes e nos resultados. Na duração, o Caminho mestre entra reduzido. O dia da transição permanece em aberto. Ver [0022](decisions/0022-pinaculos.md).

## Como liberar o motor

O motor só deixa de lançar `MethodologyNotApprovedError` quando todas as pendências que alimentam o produto em implementação estiverem escritas, revisadas e registradas como decisão aceita. Aprovar um item não autoriza implementar os outros.

## Índice das pendências

| ID | Tema | Produtos | Status |
| --- | --- | --- | --- |
| P1 | Grafia do nome usada em cada cálculo | Mapa | Resolvida |
| P2 | Mapa de letras para números | Mapa | Resolvida |
| P3 | Vogais, consoantes e letras ambíguas | Mapa | Resolvida |
| P4 | Redução numérica e números mestres | Mapa e Ciclos | Parcial |
| P5 | Data de nascimento | Mapa e Ciclos | Resolvida |
| P6 | Caminho de Vida | Mapa | Resolvida |
| P7 | Expressão | Mapa | Resolvida |
| P8 | Alma | Mapa | Resolvida |
| P9 | Personalidade | Mapa | Resolvida |
| P10 | Dia de nascimento | Mapa | Resolvida |
| P11 | Ciclos de vida | Mapa | Resolvida |
| P12 | Pináculos | Mapa e Ciclos | Resolvida |
| P13 | Desafios | Mapa e Ciclos | Pendente |
| P14 | Ano pessoal | Ciclos | Pendente |
| P15 | Mês pessoal | Ciclos | Pendente |
| P16 | Recorte do trimestre | Ciclos | Pendente |
| P17 | Pináculo e desafio vigentes | Ciclos | Pendente |
| P18 | Interpretação integrada e síntese | Mapa e Ciclos | Pendente |
| P19 | Trilha de auditoria do cálculo | Mapa e Ciclos | Resolvida |
| P20 | Esquema de versão | Mapa e Ciclos | Pendente |

## P1. Grafia do nome

Status: resolvida. Decisões em [0008](decisions/0008-nome-de-nascimento.md) e [0012](decisions/0012-normalizacao-do-nome.md).

Aceito antes desta rodada:

- Expressão, Alma e Personalidade usam o nome completo de nascimento.
- O nome original e a versão normalizada são ambos preservados.
- Partícula, prenome e sobrenome que estejam nesse nome entram na fonte.

Aceito agora:

- A versão de cálculo usa NFD, remove `Mn` e converte a maiúsculas pela conversão padrão, sem seguir o idioma da interface.
- A maiúscula de um caractere só é aceita se for exatamente uma letra `A–Z`. `ß` e `ﬁ` recusam. Não viram `SS` nem `FI`.
- Separadores sem valor: espaços `Zs`, hífens `U+002D`, `U+2010`, `U+2011`, `U+2013` e `U+2014`, apóstrofos `U+0027`, `U+2019`, `U+2018` e `U+02BC`.
- Qualquer outro caractere recusa o cálculo. Não há NFKD nem transliteração. `ø`, `ł`, `æ`, letra larga e número romano tipográfico recusam.

## P2. Mapa de letras para números

Status: resolvida. Y = 7 já estava em [0009](decisions/0009-classificacao-do-y.md). A grade completa está em [0013](decisions/0013-tabela-pitagorica.md).

| Valor | Letras |
| --- | --- |
| 1 | A, J, S |
| 2 | B, K, T |
| 3 | C, L, U |
| 4 | D, M, V |
| 5 | E, N, W |
| 6 | F, O, X |
| 7 | G, P, Y |
| 8 | H, Q, Z |
| 9 | I, R |

Acento, cedilha e til não têm valor próprio. Caem na letra base pela normalização de P1. `ç` vale como C. `ñ` vale como N. Caractere que não vira `A–Z` não recebe número: o cálculo é recusado.

## P3. Vogais, consoantes e letras ambíguas

Status: resolvida. Decisões em [0009](decisions/0009-classificacao-do-y.md), [0010](decisions/0010-w-e-resultado-vazio.md) e [0015](decisions/0015-inventario-de-vogais.md).

Depois da normalização, a classe é da letra base.

| Letras | Classe |
| --- | --- |
| A, E, I, O, U | Vogal |
| B, C, D, F, G, H, J, K, L, M, N, P, Q, R, S, T, V, W, X, Z | Consoante |
| Y | Vogal ou consoante, por ocorrência, confirmada pela pessoa |

Acento, cedilha, til e trema não criam classe. `Á` é vogal porque a base é A. `Ç` e `Ñ` são consoantes. `Ü` é vogal.

A classificação é ortográfica. H mudo, U de QU ou GU, ditongo, vogal nasal e dígrafo contam cada letra. Não há outra regra fonética além do Y já aceito. W que soe como vogal continua consoante no MVP.

Cada letra classificada entra na Alma ou na Personalidade, e só numa das duas. A Expressão recebe todas. Com os dois indicadores fechados, a soma original da Alma mais a soma original da Personalidade é a soma original da Expressão. Lado vazio não é gravado como 0: o outro lado, se houver letras, repete a soma da Expressão.

Y sem confirmação deixa Alma e Personalidade em `incomplete`. `incomplete` não é `empty`. Sem vogal, depois da classificação, a Alma fica `empty`. Sem consoante, a Personalidade fica `empty`. `empty` não vira 0 nem 9. Entrada inválida deixa os três indicadores em `rejected`. Os identificadores estão na decisão [0017](decisions/0017-estados-dos-indicadores-do-nome.md).

## P4. Redução numérica e números mestres

Status: parcial. Decisões em [0011](decisions/0011-reducao-por-indicador.md), [0016](decisions/0016-reducao-expressao-alma-personalidade.md), [0019](decisions/0019-caminho-de-vida.md), [0020](decisions/0020-dia-de-nascimento.md), [0021](decisions/0021-ciclos-de-vida.md) e [0022](decisions/0022-pinaculos.md).

Aceito para qualquer indicador que venha a ter política:

- 11, 22 e 33 podem ser preservados apenas quando a política daquele indicador permitir.
- Não há preservação automática em todas as etapas.
- Cada indicador declara a própria política.
- No nome, todas as letras pertinentes são somadas antes da redução. Não há redução independente por palavra.
- O snapshot guarda a soma original, as etapas aplicadas, a raiz não aplicada quando houver mestre, o resultado final, o mestre preservado, e a versão da metodologia. O resultado final pode ser 11, 22 ou 33. O estado desse indicador é `calculated`, não um sinônimo de redução a um dígito.

Aceito para Expressão, Alma e Personalidade, cada um sobre a própria soma integral. A política se chama `mestre-11-22-33`.

1. Partir da soma original.
2. Enquanto o valor for maior que 9 e não for 11, 22 nem 33, substituí-lo pela soma dos dígitos decimais. Cada valor é uma etapa aplicada.
3. Se o valor final for 11, 22 ou 33, ele é o resultado e o mestre. A raiz 2, 4 ou 6 fica registrada e não é aplicada.
4. Se o valor final for um dígito de 1 a 9, ele é o resultado. Não há mestre.
5. Qualquer outro inteiro segue. 10, 12, 13, 14, 16, 19, 44 e 66 não param.
6. Passagem por 11, 22 ou 33 no meio do nome, antes da soma integral, não é resultado.

Indicador `empty` ou `incomplete` não entra nessa operação. `empty` não é 0. O estado da conta concluída é `calculated`, também quando o resultado é 11, 22 ou 33 preservados, e também quando o valor já era um dígito. Entrada inválida deixa os três indicadores em `rejected`. Os quatro identificadores estão na decisão [0017](decisions/0017-estados-dos-indicadores-do-nome.md).

Pendente, de propósito:

- A política de desafios, ano pessoal e mês pessoal. Os Ciclos de Vida já têm a própria lista, na decisão [0021](decisions/0021-ciclos-de-vida.md): 11 e 22 permanecem, 33 segue para 6. Os Pináculos já têm a própria lista, na decisão [0022](decisions/0022-pinaculos.md): 11, 22 e 33 permanecem nos componentes e nos resultados, e o Caminho mestre é reduzido só na duração. Nenhuma dessas listas vem automaticamente de outra.
- O que a política ainda aberta faz quando um mestre entra numa soma ou subtração seguinte. No Caminho de Vida, o componente entra com o valor preservado. Nos Pináculos, P3 soma os resultados finais preservados, e a duração reduz o Caminho mestre antes da subtração. O Dia de Nascimento não tem soma seguinte. Expressão, Alma e Personalidade também não têm. Desafios, ano pessoal e mês pessoal continuam sem essa decisão.
- A operação aritmética genérica não autoriza, sozinha, produzir o número de um indicador que ainda não tenha política escrita.

## P5. Data de nascimento

Status: resolvida. Decisão em [0018](decisions/0018-data-de-nascimento.md).

O calendário é o gregoriano proléptico. Não há conversão de outro calendário e não há lacuna local. A forma interna é `YYYY-MM-DD`, sem hora e sem fuso. Dia, mês e ano são inteiros. A frase exibida não entra no cálculo.

`1987-01-22` é dia 22, mês 1 e ano 1987.

No MVP, o ano vai de `0001` a `9999`, inclusive. `0000`, anos negativos e anos acima de `9999` não entram. Ano com menos de quatro algarismos não é expandido nem completado com zeros.

A data entra quando é um dia real desse calendário. Ano bissexto: divisível por 4, e ano de século só quando também é divisível por 400. Data impossível não é corrigida. Data incompleta não produz número. Nenhuma das duas invalida os indicadores do nome.

## P6. Caminho de Vida

Status: resolvida. Decisão em [0019](decisions/0019-caminho-de-vida.md), sobre a data da decisão [0018](decisions/0018-data-de-nascimento.md).

A montagem é por componentes. Soma de inteiros e soma de todos os algarismos não são o cálculo.

1. Reduzir o dia até 11, 22, 33 ou um algarismo de 1 a 9.
2. Reduzir o mês pela mesma regra.
3. Reduzir o ano pela mesma regra.
4. Somar os três valores preservados. O mestre entra com o próprio valor. A raiz não o substitui.
5. Reduzir essa soma pela mesma regra.
6. 11, 22 ou 33 no fim são o resultado e o mestre. A raiz 2, 4 ou 6 fica registrada e não é aplicada.
7. Um dígito de 1 a 9 é o resultado, sem mestre.
8. 13, 14, 16, 19 e qualquer outro inteiro fora de 11, 22 e 33 seguem. Não são capítulo do Mapa.

`1987-01-22` tem Caminho 3, pela conta 22 + 1 + 7 = 30 → 3. `2018-11-29` tem Caminho 33. `1950-01-04` tem Caminho 11.

Esta política não é a de Expressão, Alma e Personalidade. Não se estende a pináculos, desafios, ciclos, ano pessoal nem mês pessoal. Os Pináculos têm a política da decisão [0022](decisions/0022-pinaculos.md). Data incompleta ou inválida não produz Caminho.

A trilha guarda a data recebida, a data normalizada, os componentes originais, a redução de cada um, o valor preservado de cada um, a soma intermediária, as etapas da redução final, a raiz não aplicada quando houver mestre, o resultado, o mestre quando houver, e as versões da metodologia e do cálculo. O formato dessas versões continua em P20.

## P7. Expressão

Status: resolvida. Decisões em [0008](decisions/0008-nome-de-nascimento.md), [0009](decisions/0009-classificacao-do-y.md), [0011](decisions/0011-reducao-por-indicador.md), [0016](decisions/0016-reducao-expressao-alma-personalidade.md) e [0017](decisions/0017-estados-dos-indicadores-do-nome.md).

- Usa o nome completo de nascimento.
- Soma todas as letras da versão normalizada. A classe do Y não tira nem acrescenta letra. Cada Y contribui com 7. W contribui com 5.
- A soma é integral. A redução é `mestre-11-22-33`, descrita em P4, sobre essa soma.
- Nome válido tem Expressão `calculated`. Ela não fica `empty` nem `incomplete`.
- Entrada inválida deixa a Expressão `rejected`.

A trilha guarda soma original, etapas aplicadas, raiz não aplicada quando o resultado for 11, 22 ou 33, resultado, mestre quando houver, e versão da metodologia.

## P8. Alma

Status: resolvida. Decisões em [0009](decisions/0009-classificacao-do-y.md), [0010](decisions/0010-w-e-resultado-vazio.md), [0015](decisions/0015-inventario-de-vogais.md), [0016](decisions/0016-reducao-expressao-alma-personalidade.md) e [0017](decisions/0017-estados-dos-indicadores-do-nome.md).

- Soma somente as vogais do nome completo de nascimento: A, E, I, O, U, e o Y de cada ocorrência confirmada como vogal.
- W não entra. Consoante não entra.
- A soma é integral. A política `mestre-11-22-33`, descrita em P4, só corre quando o estado é `calculated`.
- Y sem classe deixa a Alma `incomplete`. Não há soma nesse estado.
- Classificação fechada e nenhuma vogal: a Alma fica `empty`. Não se grava 0 nem 9.
- Entrada inválida deixa a Alma `rejected`.

A trilha do estado `calculated` é a mesma da Expressão. `empty` e `incomplete` ficam sem número.

## P9. Personalidade

Status: resolvida. Decisões em [0009](decisions/0009-classificacao-do-y.md), [0010](decisions/0010-w-e-resultado-vazio.md), [0013](decisions/0013-tabela-pitagorica.md), [0015](decisions/0015-inventario-de-vogais.md), [0016](decisions/0016-reducao-expressao-alma-personalidade.md) e [0017](decisions/0017-estados-dos-indicadores-do-nome.md).

- Soma somente as consoantes do nome completo de nascimento, inclusive W com valor 5, e o Y de cada ocorrência confirmada como consoante.
- Vogal não entra.
- A soma é integral. A política `mestre-11-22-33`, descrita em P4, só corre quando o estado é `calculated`.
- Y sem classe deixa a Personalidade `incomplete`. Não há soma nesse estado.
- Classificação fechada e nenhuma consoante: a Personalidade fica `empty`. Não se grava 0 nem 9.
- Entrada inválida deixa a Personalidade `rejected`.

A trilha do estado `calculated` é a mesma da Expressão. `empty` e `incomplete` ficam sem número.

## P10. Dia de nascimento

Status: resolvida. Decisão em [0020](decisions/0020-dia-de-nascimento.md), sobre a data da decisão [0018](decisions/0018-data-de-nascimento.md). A proposta permanece em [BIRTH_DAY_PROPOSAL.md](methodology/BIRTH_DAY_PROPOSAL.md).

O Dia de Nascimento é independente do Caminho de Vida. A entrada é o dia inteiro de uma data já aceita. A redução continua até 11, 22 ou um algarismo de 1 a 9. 11 e 22 são o resultado principal. 33 não entra na lista. 13, 14, 16, 19 e os demais inteiros seguem até um algarismo e não são capítulo.

A raiz secundária de 11 é 2. A de 22 é 4. Ela fica registrada e não substitui o resultado principal.

O dia original fica armazenado como origem. Não é um segundo indicador, não gera um segundo resultado e não recebe interpretação independente no MVP. O uso editorial fica em P18.

A trilha guarda a data de origem, o dia extraído, a sequência ordenada de reduções e os resultados intermediários quando houver, o resultado principal, a raiz secundária quando houver, a preservação do mestre quando houver, e a versão da metodologia. O formato da versão continua em P20.

O dia 11 resulta em 11. O dia 22 resulta em 22. O dia 29 resulta em 11, pela sequência 2 + 9. O dia 13 resulta em 4, pela sequência 1 + 3. O dia 19 resulta em 1, com resultado intermediário 10. `1987-01-22` tem Dia de Nascimento 22. O Caminho dessa data continua 3.

## P11. Ciclos de vida

Status: resolvida. Decisão em [0021](decisions/0021-ciclos-de-vida.md), aprovada pelo usuário em 2026-12-07. A proposta e as divergências permanecem em [LIFE_CYCLES_PROPOSAL.md](methodology/LIFE_CYCLES_PROPOSAL.md). A data vem da decisão [0018](decisions/0018-data-de-nascimento.md). O Caminho usado na duração vem da decisão [0019](decisions/0019-caminho-de-vida.md). O Dia de Nascimento, na decisão [0020](decisions/0020-dia-de-nascimento.md), é outro indicador.

Há três ciclos, nesta ordem: mês, dia e ano. Não são pináculo, desafio nem ano pessoal.

Data incompleta ou inválida não produz os três números, não produz `T` e não invalida os indicadores do nome.

### Números

Cada componente reduz até 11, 22 ou um algarismo de 1 a 9. Enquanto o valor for maior que 9 e não for 11 nem 22, é substituído pela soma dos algarismos. 33 segue para 6. 13, 14, 16 e 19 seguem até um algarismo e não são resultado.

- Mês: 1 a 9 permanecem. 10 segue para 1. 11 permanece. 12 segue para 3.
- Dia: 11 e 22 permanecem. 29 segue para 11.
- Ano: a mesma parada. Soma 33 segue para 6, ainda que o componente do Caminho permaneça 33.

A raiz 2 ou 4 fica registrada e não substitui o número. O 11 do primeiro ciclo não reduz a 2.

### Duração

A linha é a do Caminho aceito. `T` é a idade completa em que o segundo ciclo começa. A segunda transição é `T + 27`. A última idade completa do ciclo anterior é `T − 1`. A fórmula `36 − d` não é a regra. No Caminho 1, `36 − 1 = 35` não é usado.

| Caminho de Vida | `T` | `T + 27` |
| --- | ---: | ---: |
| 1 | 26 | 53 |
| 2 | 34 | 61 |
| 3 | 33 | 60 |
| 4 | 32 | 59 |
| 5 | 31 | 58 |
| 6 | 30 | 57 |
| 7 | 29 | 56 |
| 8 | 28 | 55 |
| 9 | 27 | 54 |
| 11 | 34 | 61 |
| 22 | 32 | 59 |
| 33 | 30 | 57 |

A linha 11 repete a linha 2. A linha 22 repete a linha 4. A linha 33 repete a linha 6 e é extrapolação aprovada. O quadro de Decoz não publica a linha 33. Não se atribui essa linha a Decoz.

O primeiro ciclo vai do nascimento até a véspera da idade `T`. O segundo vai dessa idade até a véspera da idade `T + 27`. O terceiro começa em `T + 27` e não tem fim.

### Fronteira

O primeiro dia de cada ciclo seguinte é o aniversário em que a idade completa passa a ser a idade da transição. Nesse dia o ciclo novo já vigora. Na véspera vigora o anterior. 1.º de janeiro não é a fronteira. O aniversário é convenção de implementação aprovada. Decoz não nomeia o dia.

A idade completa é o número de aniversários já ocorridos. Uma data anterior ao nascimento não tem ciclo vigente.

### 29 de fevereiro

Em ano bissexto, o aniversário é 29 de fevereiro. Em ano comum, o ciclo novo começa em 1.º de março, e 28 de fevereiro ainda pertence ao ciclo anterior. A mesma data serve de aniversário para a idade completa. A regra vale para `T` e para `T + 27`. É convenção aprovada. As fontes não definem o caso. `1900-02-29` não é data aceita.

### Trilha

A trilha guarda a data de origem, as três partes, a sequência de cada redução e o resultado intermediário quando houver, os três números, o mestre preservado quando for 11 ou 22, a raiz registrada sem substituir o número e, numa consulta, a idade completa e o ciclo vigente. O formato da versão continua em P20.

A implementação futura registra ainda três elementos, sem os quais a conta não é auditável:

- A regra de duração aplicada: a tabela desta seção, a linha do Caminho e, no Caminho 33, a marca de que a linha é extrapolação da linha 6. A regra registrada não é `36 − d`, não é a faixa do livro de 2002 e não são as idades da ABRAN.
- A idade de transição: `T` e `T + 27`.
- O dia da fronteira temporal: a data de calendário em que o segundo ciclo começa e a data em que o terceiro começa. No nascimento em 29 de fevereiro, ano comum, essa data é 1.º de março.

## P12. Pináculos

Status: resolvida. Decisão em [0022](decisions/0022-pinaculos.md), aprovada pelo usuário em 2026-12-07. A proposta permanece em [PINNACLES_PROPOSAL.md](methodology/PINNACLES_PROPOSAL.md). A data vem da decisão [0018](decisions/0018-data-de-nascimento.md). O Caminho usado na duração vem da decisão [0019](decisions/0019-caminho-de-vida.md). Os Ciclos de Vida, na decisão [0021](decisions/0021-ciclos-de-vida.md), são outro indicador.

Há quatro pináculos, nesta ordem: mês + dia, dia + ano, a soma desses dois resultados, e mês + ano. O terceiro soma os resultados finais do primeiro e do segundo. O mestre preservado entra com o próprio valor.

Data incompleta ou inválida não produz os quatro números, não produz `T` e não invalida os indicadores do nome.

### Números

Mês, dia e ano são reduzidos antes das somas. Enquanto o valor atual for maior que 9 e não for 11, 22 nem 33, é substituído pela soma dos algarismos. 11, 22 e 33 permanecem no componente e no resultado de cada pináculo. 13, 14, 16, 19 e os demais compostos fora dessa lista seguem até um dígito ou até um mestre. A raiz 2, 4 ou 6 fica registrada e não substitui o número.

O dia 15 entra como 6. O dia 18 entra como 9. O dia 11 permanece 11.

`1984-05-11` tem pináculos 7, 33, 4 e 9. Os números são publicados. `1949-05-15` tem pináculos 11, 11, 22 e 1. Os números são publicados. `2002-11-18` tem pináculos 2, 4, 6 e 6. Essa conta é reconstruída. As etapas estão nos casos de teste.

### Duração

`T = 36 − d`. `d` é o Caminho da decisão 0019 quando ele já é um dígito. Se o Caminho for 11, 22 ou 33, `d` é 2, 4 ou 6, e só nessa subtração. O Caminho em si não muda.

O segundo pináculo dura nove anos. O terceiro dura nove anos. O quarto ocupa o restante da vida. As idades da fórmula são `T`, `T + 9` e `T + 18`.

A página atual publica o Caminho 8 na idade 28. O livro de 2002 publica, para 15/05/1949 e Caminho 7, as idades 29, 38 e 47. O trecho consultado desse livro não determina a redução dos Caminhos mestres. A página atual determina. A regra desta seção é a da página atual.

O livro de 2002 relaciona a mudança aos Anos Pessoais 9 e 1. Essa relação não é a regra operacional da transição. O Ano Pessoal continua em P14.

### O que permanece aberto

O dia exato da transição. Se a fronteira operacional é o aniversário ou o ano civil. Se os nove anos são intervalos exatos entre aniversários. O nascimento em 29 de fevereiro. O horário de nascimento. O fuso horário. A cúspide do Ano Pessoal aplicada ao pináculo.

A tabela, o aniversário e o 1.º de março dos Ciclos de Vida não fecham esses pontos. O pináculo vigente continua em P17.

### Trilha

A trilha guarda a data de origem, as três partes, a sequência de cada redução, os quatro resultados com o composto intermediário quando houver, o mestre preservado quando for 11, 22 ou 33, a raiz registrada sem substituir o número, o Caminho da decisão 0019, o dígito usado na duração e as idades `T`, `T + 9` e `T + 18`. Não guarda o dia da transição. O formato da versão continua em P20.

## P13. Desafios

Status: pendente.

Decidir quantos desafios existem, a expressão de cada um e o tratamento de resultado nulo ou de valores que P4 preservaria em outros cálculos. O desafio vigente de Ciclos depende desta decisão e de P17.

## P14. Ano pessoal

Status: pendente.

Decidir o procedimento do ano pessoal e o momento em que o ano numerológico troca: virada do calendário civil, aniversário, ou outro marco.

## P15. Mês pessoal

Status: pendente.

Decidir o procedimento do mês pessoal e se o mês numerológico acompanha o calendário civil ou o aniversário.

## P16. Recorte do trimestre

Status: pendente.

Decidir quais três meses entram no relatório de Ciclos. Candidatos de produto, ainda sem escolha:

- Trimestre civil
- Três meses a partir do aniversário
- Três meses a partir da compra ou da renovação

A escolha é de produto e de metodologia ao mesmo tempo, porque muda quais meses pessoais são analisados.

## P17. Pináculo e desafio vigentes

Status: pendente.

Os quatro números e as idades da fórmula do pináculo estão em P12. O dia exato em que um pináculo passa a vigorar continua aqui, junto com os itens que P12 deixou abertos. O desafio vigente depende de P13, que continua pendente. A fronteira dos Ciclos de Vida não preenche esta data.

## P18. Interpretação integrada e síntese

Status: pendente. Este item é editorial, não aritmético.

Decidir:

- Quem aprova os textos
- Se cada número tem um texto por tema
- Se combinações de números geram textos próprios
- Se a tradução para português, espanhol e inglês é literal ou adaptada
- O que a “interpretação integrada” e a “síntese de autoconhecimento” acrescentam além dos temas separados

O catálogo em `numerology/interpretation` permanece vazio até essa aprovação. Texto aprovado entra com a versão da metodologia à qual pertence.

## P19. Trilha de auditoria do cálculo

Status: resolvida. Decisões em [0011](decisions/0011-reducao-por-indicador.md), [0016](decisions/0016-reducao-expressao-alma-personalidade.md), [0017](decisions/0017-estados-dos-indicadores-do-nome.md), [0018](decisions/0018-data-de-nascimento.md), [0019](decisions/0019-caminho-de-vida.md), [0020](decisions/0020-dia-de-nascimento.md), [0021](decisions/0021-ciclos-de-vida.md) e [0022](decisions/0022-pinaculos.md), com o nome em [0008](decisions/0008-nome-de-nascimento.md) e o Y em [0009](decisions/0009-classificacao-do-y.md).

O snapshot do cálculo guarda:

- o nome original
- a versão normalizada
- a classe confirmada de cada Y, quando o nome tiver Y
- o estado de cada indicador do nome: `empty`, `incomplete`, `calculated` ou `rejected`
- a soma original, quando o estado é `calculated`
- as etapas de redução aplicadas, quando houver
- a raiz não aplicada, quando o resultado for 11, 22 ou 33
- o resultado final
- o número mestre preservado, quando a política daquele indicador preservar um
- a versão da metodologia

`empty`, `incomplete` e `rejected` não gravam número. `empty` não é 0. `calculated` inclui o mestre preservado e o dígito que não precisou de etapa. A versão normalizada, o inventário e as classes de Y tornam a trilha do nome reproduzível.

A trilha do Caminho de Vida, quando a data foi aceita, guarda em separado:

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

Data incompleta ou inválida fica nessa trilha sem número de Caminho. Os indicadores do nome não dependem dessa data.

A trilha do Dia de Nascimento, quando a data foi aceita, guarda em separado:

- a data de nascimento de origem
- o dia de calendário extraído
- a sequência ordenada de operações, com cada redução e o resultado intermediário, quando houver
- o resultado principal
- a raiz secundária, quando o resultado principal for 11 ou 22
- a indicação de que um mestre foi preservado, quando o resultado principal for 11 ou 22
- a versão da metodologia

O dia original não é um segundo resultado. O formato da versão continua em P20.

A trilha dos Ciclos de Vida, quando a data foi aceita, guarda em separado:

- a data de nascimento de origem
- o mês, o dia e o ano extraídos
- a sequência ordenada de reduções de cada parte, com o resultado intermediário quando houver
- os três números
- o mestre preservado, quando o número for 11 ou 22, e a raiz 2 ou 4, sem substituir o número
- a regra de duração aplicada: a tabela da decisão 0021, a linha escolhida pelo Caminho e, quando o Caminho for 33, a marca de que a linha é a extrapolação da linha 6
- a idade de transição `T` e a segunda idade `T + 27`
- o dia da fronteira temporal de cada passagem, na data de calendário. Se o nascimento for 29 de fevereiro e o ano dessa passagem não for bissexto, a data é 1.º de março
- para uma data de consulta, a idade completa e qual dos três ciclos essa idade seleciona
- a versão da metodologia

Data incompleta ou inválida fica sem número de ciclo, sem regra de duração, sem `T` e sem dia de fronteira. Os indicadores do nome não dependem dessa data.

A trilha dos Pináculos, quando a data foi aceita, guarda em separado:

- a data de nascimento de origem
- o mês, o dia e o ano extraídos
- a sequência ordenada de reduções de cada parte, com o resultado intermediário quando houver
- os quatro resultados, com a soma e o composto intermediário quando houver
- o mestre preservado, quando o resultado for 11, 22 ou 33, e a raiz 2, 4 ou 6, sem substituir o número
- o Caminho da decisão 0019 e o dígito usado na duração, com a marca de que 11, 22 ou 33 foram reduzidos só nessa subtração
- as idades da fórmula `T`, `T + 9` e `T + 18`
- a versão da metodologia

Essa trilha não guarda o dia da transição, o horário, o fuso, a cúspide do Ano Pessoal nem o pináculo de uma data de consulta. Data incompleta ou inválida fica sem número de pináculo e sem `T`. Os indicadores do nome não dependem dessa data.

A forma física das colunas espera a persistência. O vocabulário do estado dos indicadores do nome já está fechado: `empty`, `incomplete`, `calculated` e `rejected`. Ver [0017](decisions/0017-estados-dos-indicadores-do-nome.md). O esquema do identificador de versão continua em P20.

## P20. Esquema de versão

Status: pendente.

Decidir:

- Como a versão da metodologia é identificada
- Como a versão do cálculo é identificada
- Se as duas versões andam juntas ou podem divergir
- Qual mudança obriga uma versão nova: regra, texto, correção de bug, tradução
- O que um relatório antigo continua mostrando depois de uma versão nova

Enquanto o esquema não existir, o motor não publica número de versão. O carimbo de relatório só exige que as versões estejam presentes; não inventa o formato.

## O que continua proibido

- Implementar redução, mapa de letras, desafio, ano pessoal ou qualquer outro cálculo antes da decisão correspondente
- Implementar Pináculos, Ciclos de Vida, ou outro indicador já decidido, enquanto `METHODOLOGY_STATUS` for `pending`
- Copiar uma fórmula “clássica” para o código como padrão provisório
- Preencher interpretação com texto de exemplo que pareça resultado real
- Gerar um PDF que apresente números ainda não especificados
