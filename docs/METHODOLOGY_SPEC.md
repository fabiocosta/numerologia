# Especificação metodológica

Status geral: **a metodologia não está aprovada por completo**. O motor permanece `pending`. Não há cálculo implementado.

Há regras aceitas de fonte do nome, de normalização, da tabela A–Z, de vogais e consoantes, de redução de Expressão, Alma e Personalidade, da data de nascimento, do Caminho de Vida, do Dia de Nascimento, dos Ciclos de Vida, dos Pináculos, dos Desafios, do Ano Pessoal, do Mês Pessoal, do Dia Pessoal e do recorte do trimestre. Este documento contém a regra dos três indicadores do nome, da data, do Caminho de Vida, do Dia de Nascimento, dos Ciclos de Vida, dos Pináculos, dos Desafios, do Ano Pessoal, do Mês Pessoal, do Dia Pessoal e do trimestre civil. Não contém a fórmula dos indicadores ainda pendentes. O código em `src/domains/numerology/engine` recusa qualquer cálculo enquanto `METHODOLOGY_STATUS` for `pending`. Uma decisão aceita não autoriza implementar o indicador enquanto esse status for `pending`.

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
- Há quatro Pináculos: mês + dia, dia + ano, a soma desses dois resultados e mês + ano. 11, 22 e 33 permanecem nos componentes e nos resultados. Na duração, o Caminho mestre entra reduzido. O MVP apresenta os marcos `T`, `T + 9` e `T + 18` e não determina o Pináculo vigente. Ver [0022](decisions/0022-pinaculos.md) e [0025](decisions/0025-temporalidade-dos-pinaculos.md).
- Há quatro Desafios: |mês − dia|, |dia − ano|, a diferença absoluta desses dois e |mês − ano|. Mês, dia e ano entram como um dígito, e 11, 22 e 33 também. Zero é resultado. O MVP apresenta os quatro números e identifica o terceiro como principal. Não há desafio vigente por idade. As referências aproximadas de idade estão na decisão [0030](decisions/0030-apresentacao-interpretativa-das-faixas-dos-desafios.md) e não selecionam um desafio. Ver [0023](decisions/0023-desafios.md) e [0024](decisions/0024-temporalidade-dos-desafios.md).
- O Ano Pessoal é a soma integral do mês de nascimento, do dia de nascimento e do ano de referência, reduzida a um dígito de 1 a 9. 11, 22 e 33 seguem para 2, 4 e 6. O ano de referência tem quatro algarismos e não é abreviado. O MVP mostra o número desse ano civil e não determina um Ano Pessoal vigente. A consulta a partir do ano de nascimento é restrição de produto. Ver [0026](decisions/0026-ano-pessoal.md).
- O Mês Pessoal soma a essa conta o mês civil inteiro, de 1 a 12, com dezembro como 12. O Dia Pessoal soma também o dia civil inteiro, de uma data válida na decisão [0018](decisions/0018-data-de-nascimento.md). Os dois reduzem a um dígito de 1 a 9. 11, 22 e 33 seguem. O MVP mostra o número do mês e do dia consultados, sem vigente e sem cúspide individual. A janela a partir do ano de nascimento é a mesma restrição de produto. Ver [0027](decisions/0027-mes-pessoal-e-dia-pessoal.md).
- O relatório de Ciclos agrupa três Meses Pessoais num trimestre civil escolhido pela pessoa: janeiro–março, abril–junho, julho–setembro ou outubro–dezembro. Não há número de trimestre, soma nem vigente. A data atual não seleciona o período. 29 de fevereiro não move fevereiro. Ver [0028](decisions/0028-recorte-do-trimestre.md).
- A política editorial organiza os textos por metodologia, versão, tema, número e idioma. Cada indicador tem texto próprio. Mestre preservado tem texto próprio. Vazio e incompleto não recebem número. Quatro textos do lote-piloto de 07/12/2026, o Caminho de Vida 11 da versão 0.5 e os Caminhos de Vida 2, 4, 6, 22 e 33 aprovados em 08/12/2026 estão aprovados e não publicados. As versões desses cinco Caminhos estão em [LIFE_PATHS_BATCH_2_DECISION_RECORD.md](methodology/LIFE_PATHS_BATCH_2_DECISION_RECORD.md). No mesmo dia foram aprovados os Pináculos 1 a 9 e 11 na versão 0.5, em [PINNACLES_ENTRIES_DECISION_RECORD.md](methodology/PINNACLES_ENTRIES_DECISION_RECORD.md). Os Pináculos 22 e 33 não foram aprovados. Em 09/12/2026 foram aprovados os Caminhos de Vida 1 e 3 na versão 0.1 e, no mesmo dia, o Caminho de Vida 5 na revisão 01, o Caminho de Vida 8 na revisão 02 e o Caminho de Vida 9 na versão 0.1, em [LIFE_PATHS_BATCH_3_DECISION_RECORD.md](methodology/LIFE_PATHS_BATCH_3_DECISION_RECORD.md). O catálogo continua vazio. `METHODOLOGY_STATUS` permanece `pending`. Ver [0029](decisions/0029-politica-editorial.md).

## Como liberar o motor

O motor só deixa de lançar `MethodologyNotApprovedError` quando todas as pendências que alimentam o produto em implementação estiverem escritas, revisadas e registradas como decisão aceita. Aprovar um item não autoriza implementar os outros.

O primeiro recorte comercial, de 08/12/2026, está em [MVP_SCOPE.md](MVP_SCOPE.md). Ele escolhe quais indicadores entram na primeira entrega. Não apaga as regras aceitas dos indicadores adiados, não altera fórmula e não muda `METHODOLOGY_STATUS`.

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
| P13 | Desafios | Mapa e Ciclos | Resolvida |
| P14 | Ano pessoal | Ciclos | Resolvida |
| P15 | Mês pessoal e dia pessoal | Ciclos | Resolvida |
| P16 | Recorte do trimestre | Ciclos | Resolvida |
| P17 | Pináculo e desafio vigentes | Ciclos | Resolvida |
| P18 | Política editorial | Mapa e Ciclos | Resolvida na política |
| P18-A | Catálogo individual | Mapa e Ciclos | Pendente. Trinta e seis textos editoriais aprovados e não publicados: cinco do lote-piloto, cinco Caminhos do lote 2, os Caminhos 1, 3 e 9 da versão 0.1, o Caminho 5 da revisão 01, o Caminho 8 da revisão 02, dez Pináculos da versão 0.5 e onze Expressões da versão 0.1. A Expressão 7 está no lote-piloto. O primeiro lançamento usa 80 dessas chaves, contadas em [MVP_SCOPE.md](MVP_SCOPE.md). Inventário em [REMAINING_ENTRIES_INVENTORY.md](methodology/REMAINING_ENTRIES_INVENTORY.md). Catálogo vazio |
| P18-B | Interpretação integrada e síntese | Mapa e Ciclos | Pendente, sem especificação |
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

Status: parcial. Decisões em [0011](decisions/0011-reducao-por-indicador.md), [0016](decisions/0016-reducao-expressao-alma-personalidade.md), [0019](decisions/0019-caminho-de-vida.md), [0020](decisions/0020-dia-de-nascimento.md), [0021](decisions/0021-ciclos-de-vida.md), [0022](decisions/0022-pinaculos.md), [0023](decisions/0023-desafios.md), [0026](decisions/0026-ano-pessoal.md) e [0027](decisions/0027-mes-pessoal-e-dia-pessoal.md).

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

- A política dos indicadores que ainda não têm lista própria. O Ano Pessoal, o Mês Pessoal e o Dia Pessoal já têm a própria lista, nas decisões [0026](decisions/0026-ano-pessoal.md) e [0027](decisions/0027-mes-pessoal-e-dia-pessoal.md): a soma integral segue até um dígito, e 11, 22 e 33 também. Os Ciclos de Vida já têm a própria lista, na decisão [0021](decisions/0021-ciclos-de-vida.md): 11 e 22 permanecem, 33 segue para 6. Os Pináculos já têm a própria lista, na decisão [0022](decisions/0022-pinaculos.md): 11, 22 e 33 permanecem nos componentes e nos resultados, e o Caminho mestre é reduzido só na duração. Os Desafios já têm a própria lista, na decisão [0023](decisions/0023-desafios.md): mês, dia e ano viram um dígito antes da diferença, e 11, 22 e 33 também. Nenhuma dessas listas vem automaticamente de outra.
- O que a política ainda aberta faz quando um mestre entra numa soma ou subtração seguinte. No Caminho de Vida, o componente entra com o valor preservado. Nos Pináculos, P3 soma os resultados finais preservados, e a duração reduz o Caminho mestre antes da subtração. Nos Desafios, 11, 22 e 33 são reduzidos antes da diferença. No Ano Pessoal, no Mês Pessoal e no Dia Pessoal, 11, 22 e 33 que apareçam na redução da soma seguem até um dígito e não são o resultado. O Dia de Nascimento não tem soma seguinte. Expressão, Alma e Personalidade também não têm.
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

Esta política não é a de Expressão, Alma e Personalidade. Não se estende a pináculos, desafios, ciclos, ano pessoal nem mês pessoal. Os Pináculos têm a política da decisão [0022](decisions/0022-pinaculos.md). Os Desafios têm a política da decisão [0023](decisions/0023-desafios.md). Data incompleta ou inválida não produz Caminho.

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

O livro de 2002 relaciona a mudança aos Anos Pessoais 9 e 1. Essa relação não é a regra operacional da transição. O Ano Pessoal está na decisão [0026](decisions/0026-ano-pessoal.md) e não escolhe o dia desta transição.

### Apresentação

A decisão [0025](decisions/0025-temporalidade-dos-pinaculos.md) apresenta os quatro números e os marcos `T`, `T + 9` e `T + 18`. O MVP não determina nem exibe um Pináculo vigente. Não há transição automática, fronteira de calendário, regra de 29 de fevereiro, hora nem fuso para este indicador. A relação com os Anos Pessoais 9 e 1 permanece contexto e não governa a troca. O Ano Pessoal está na decisão [0026](decisions/0026-ano-pessoal.md) e não altera esta apresentação.

### Trilha

A trilha guarda a data de origem, as três partes, a sequência de cada redução, os quatro resultados com o composto intermediário quando houver, o mestre preservado quando for 11, 22 ou 33, a raiz registrada sem substituir o número, o Caminho da decisão 0019, o dígito usado na duração e as idades `T`, `T + 9` e `T + 18`. Não guarda o dia da transição. O formato da versão continua em P20.

## P13. Desafios

Status: resolvida na estrutura matemática. Decisão em [0023](decisions/0023-desafios.md), aprovada pelo usuário em 2026-12-07. A proposta permanece em [CHALLENGES_PROPOSAL.md](methodology/CHALLENGES_PROPOSAL.md). A data vem da decisão [0018](decisions/0018-data-de-nascimento.md). Esta conta não altera o Caminho da decisão [0019](decisions/0019-caminho-de-vida.md) nem os Pináculos da decisão [0022](decisions/0022-pinaculos.md). Os Ciclos de Vida, na decisão [0021](decisions/0021-ciclos-de-vida.md), são outro indicador.

Há quatro desafios, nesta ordem: |mês − dia|, |dia − ano|, a diferença absoluta desses dois resultados, e |mês − ano|. O terceiro é o principal. A fonte o descreve como presente durante toda a vida.

Data incompleta ou inválida não produz os quatro números e não invalida os indicadores do nome.

### Números

Mês, dia e ano são reduzidos a um dígito antes das subtrações. Enquanto o valor atual for maior que 9, é substituído pela soma dos algarismos. 11 vira 2, 22 vira 4 e 33 vira 6, só neste operando. A diferença é absoluta. O resultado fica entre 0 e 8. Zero é resultado e não é `empty`.

O dia 22 entra como 4. O dia 11 entra como 2. O ano 22 entra como 4.

`1987-01-22` tem desafios 3, 3, 0 e 6. Essa conta é aplicação da regra. O Caminho dessa data continua 3. `1962-07-03` tem desafios 4, 6, 2 e 2. Os números são publicados. `1936-10-12` tem desafios 2, 2, 0 e 0. Os números são publicados, e os zeros são resultado. `1991-07-07` tem desafios 0, 5, 5 e 5. Os números são publicados. `1984-05-11` tem desafios 3, 2, 1 e 1. Essa conta é aplicação, com o dia 11 e o ano 22 já reduzidos. As etapas estão nos casos de teste.

### O que a fonte publica sobre o significado

A página atual de Decoz descreve 0 a 8. Essa descrição é referência documental. O texto do produto continua em P18.

### Apresentação

A decisão [0024](decisions/0024-temporalidade-dos-desafios.md) apresenta os quatro números e identifica o terceiro como principal. O MVP não determina nem exibe um desafio vigente por idade. Não há transição automática, fronteira de calendário, regra de 29 de fevereiro, hora nem fuso para este indicador. A trilha não guarda idade de início, idade de término nem dia de fronteira.

A decisão [0030](decisions/0030-apresentacao-interpretativa-das-faixas-dos-desafios.md) acrescenta referências interpretativas. Elas não são períodos matemáticos, não marcam começo nem fim da conta e não escolhem um desafio.

| Desafio | Referência interpretativa |
| --- | --- |
| Primeiro | Do nascimento até aproximadamente 30–35 anos |
| Segundo | Aproximadamente dos 30–35 até os 55–60 anos |
| Principal | Do nascimento até o fim da vida |
| Quarto | Tende a ganhar maior expressão a partir de aproximadamente 55–60 anos |

A faixa do segundo é síntese interpretativa das referências registradas na pesquisa. Não é fronteira cronológica expressa por Decoz. A referência do quarto indica maior expressão. Não é início matemático nem exclusividade.

As idades são aproximadas. Não são limites rígidos nem transições obrigatórias. Um desafio não desaparece quando outro ganha expressão. Os quatro resultados permanecem no mapa. As influências podem se sobrepor. O principal permanece associado à vida inteira. As referências servem para contextualização, identificação e autorreflexão. A experiência individual pode não corresponder exatamente às faixas.

A nota de apresentação é: «As faixas etárias apresentadas são referências aproximadas baseadas na metodologia numerológica adotada. Elas ajudam a contextualizar os possíveis períodos de maior expressão dos desafios, mas não representam limites rígidos ou transições obrigatórias. Cada pessoa vivencia esses aprendizados de maneira particular, e diferentes desafios podem se manifestar simultaneamente ao longo da vida.»

Não se usa «desafio vigente», «desafio atual» nem «desafio dominante em determinada idade». Não se afirma início exato do segundo, fim exato do primeiro nem início exato do quarto. Não há sequência de períodos exclusivos. As faixas de Machado e da ABRAN não entram. As idades dos Ciclos de Vida e as dos Pináculos não entram.

## P14. Ano pessoal

Status: resolvida. Decisão em [0026](decisions/0026-ano-pessoal.md), aprovada pelo usuário em 2026-12-07 sobre a proposta 0.1 em [PERSONAL_YEAR_PROPOSAL.md](methodology/PERSONAL_YEAR_PROPOSAL.md).

Para uma data já aceita e um ano de referência explícito:

`AP = reduzir(mês + dia + ano de referência)`

O mês e o dia entram como estão na data. O ano entra com quatro algarismos, sem abreviação. A redução vai até um dígito de 1 a 9. 11, 22 e 33 seguem para 2, 4 e 6. Essa lista não passa aos outros indicadores.

O resultado é o Ano Pessoal do ano civil consultado. O MVP não determina um vigente numa data, não calcula cúspide e não cria regra de 29 de fevereiro, hora ou fuso. A sobreposição descrita nas páginas atuais de Decoz, e a cúspide de três meses registrada na ADR 0022 a partir do livro de 2002, permanecem contexto. Nenhuma duração vira calendário operacional.

No MVP, o ano de referência pode ser o ano civil de nascimento ou um ano posterior. Anos anteriores ao nascimento não são oferecidos. Essa restrição é de produto e é independente da fórmula. Machado/ABRAN não entra no cálculo.

Mês Pessoal e Dia Pessoal estão na decisão [0027](decisions/0027-mes-pessoal-e-dia-pessoal.md). Os textos de 1 a 9 continuam em P18.

A trilha guarda o mês, o dia, o ano de referência, a soma original, as etapas e o dígito final. Não guarda vigente, cúspide, hora nem fuso. Consulta fora do intervalo, ou data incompleta ou inválida, fica sem Ano Pessoal. Os indicadores do nome não dependem dessa data.

## P15. Mês pessoal e dia pessoal

Status: resolvida. Decisão em [0027](decisions/0027-mes-pessoal-e-dia-pessoal.md), aprovada pelo usuário em 2026-12-07 sobre a proposta 0.2 em [PERSONAL_MONTH_DAY_PROPOSAL.md](methodology/PERSONAL_MONTH_DAY_PROPOSAL.md).

Para uma data de nascimento já aceita, um ano de referência da decisão 0026 e uma data consultada válida na decisão 0018:

`MP = reduzir(mês de nascimento + dia de nascimento + ano de referência + mês civil)`

`DP = reduzir(mês de nascimento + dia de nascimento + ano de referência + mês civil + dia civil)`

O mês civil entra inteiro, de 1 a 12. Dezembro é 12 na trilha. Essa apresentação é convenção do projeto: uma página de Decoz reduz 12 a 3 antes da soma, com o mesmo dígito e outra trilha. A forma curta, sobre o dígito já reduzido, não é o cálculo.

A redução vai até um dígito de 1 a 9. 11, 22 e 33 seguem para 2, 4 e 6. Caminho de Vida, ano de nascimento, Ciclos de Vida, Pináculos e Desafios não entram.

O resultado é o número do mês civil e do dia civil consultados. Não há vigente por influência nem cúspide individual. Uma nota geral pode mencionar a sobreposição descrita por Decoz, sem duração e sem previsão individual. A troca de dezembro para janeiro, e a do último dia para o dia 1, decorrem da fórmula.

`2026-02-29` não produz número. `2024-02-29` entra como mês 2 e dia 29, sem regra especial de hora ou fuso. A consulta a partir do ano de nascimento, inclusive antes do aniversário nesse ano, é a restrição de produto da decisão 0026. Machado/ABRAN e os artigos de Berzoti não entram. Os textos, inclusive 16 e 25, continuam em P18.

A trilha guarda a soma longa, o mês civil inteiro, o dia civil inteiro quando houver Dia Pessoal, as etapas e o dígito. Não guarda vigente nem cúspide individual. Data inválida, data incompleta ou ano anterior ao nascimento fica sem número. Os indicadores do nome não dependem dessa consulta.

## P16. Recorte do trimestre

Status: resolvida. Decisão em [0028](decisions/0028-recorte-do-trimestre.md), aprovada pelo usuário em 2026-12-07 sobre quatro decisões da proposta 0.1 em [QUARTER_WINDOW_PROPOSAL.md](methodology/QUARTER_WINDOW_PROPOSAL.md).

P16 organiza a apresentação do relatório de Ciclos. Não cria indicador, fórmula, número de trimestre nem metodologia adicional. Decoz não apresenta regra numerológica própria de trimestre. A decisão é convenção de produto.

O trimestre agrupa três Meses Pessoais da decisão [0027](decisions/0027-mes-pessoal-e-dia-pessoal.md). Cada mês conserva o próprio dígito. Os três resultados não são somados nem reduzidos. Não há interpretação do trimestre. Os textos continuam em P18.

Os períodos são meses civis inteiros:

1. Janeiro, fevereiro e março.
2. Abril, maio e junho.
3. Julho, agosto e setembro.
4. Outubro, novembro e dezembro.

A pessoa escolhe o ano civil e o trimestre. A data atual não seleciona o período. O trimestre escolhido não é vigente nem influência especial. A escolha não depende de nascimento, aniversário, compra, renovação nem assinatura.

A consulta usa os limites das decisões [0026](decisions/0026-ano-pessoal.md) e [0027](decisions/0027-mes-pessoal-e-dia-pessoal.md). Ano anterior ao nascimento não é oferecido. O ano de nascimento é oferecido, inclusive antes do aniversário. Anos posteriores seguem essas regras.

29 de fevereiro não altera os períodos. Fevereiro permanece no primeiro trimestre, com 28 ou com 29 dias. Não há regra de aniversário, hora ou fuso. A validade da data continua na decisão [0018](decisions/0018-data-de-nascimento.md).

Três meses a partir do aniversário, e três meses a partir da compra ou da renovação, não entram no MVP.

A trilha guarda o ano escolhido, o índice do trimestre e os três meses civis. Cada mês guarda a trilha da decisão 0027. Não guarda soma, número trimestral, data atual como seletor, aniversário, compra, hora, fuso nem vigente.

## P17. Pináculo e desafio vigentes

Status: resolvida na apresentação. Os Desafios estão nas decisões [0024](decisions/0024-temporalidade-dos-desafios.md) e [0030](decisions/0030-apresentacao-interpretativa-das-faixas-dos-desafios.md). Os Pináculos estão na decisão [0025](decisions/0025-temporalidade-dos-pinaculos.md), aprovada pelo usuário em 2026-12-07 sobre a proposta 0.1 em [PINNACLE_TEMPORALITY_PROPOSAL.md](methodology/PINNACLE_TEMPORALITY_PROPOSAL.md). Os números dos Pináculos e as idades da fórmula continuam na decisão [0022](decisions/0022-pinaculos.md). Os números dos Desafios continuam na decisão [0023](decisions/0023-desafios.md).

O MVP mostra os quatro Desafios e identifica o terceiro como principal. Mostra também as referências aproximadas da decisão 0030. Elas não selecionam desafio e não criam transição. Mostra os quatro Pináculos e os marcos `T`, `T + 9` e `T + 18`. Não calcula nem exibe o desafio vigente nem o Pináculo vigente. Não há transição automática em nenhum dos dois. A relação do livro de 2002 entre Pináculos e Anos Pessoais 9 e 1 fica como contexto e não escolhe período. Machado/ABRAN não entra. A fronteira dos Ciclos de Vida não entra.

P14, P15, P16, P18 e P20 não são decididos aqui.

## P18. Política editorial

Status: resolvida na política. Decisão em [0029](decisions/0029-politica-editorial.md), aprovada pelo usuário em 2026-12-07 sobre a estrutura da proposta 0.1 em [INTERPRETATION_INVENTORY_PROPOSAL.md](methodology/INTERPRETATION_INVENTORY_PROPOSAL.md). O lote-piloto está na versão 0.5 de [PILOT_ENTRIES_PROPOSAL.md](methodology/PILOT_ENTRIES_PROPOSAL.md). Em 07/12/2026 o usuário aprovou os textos de Caminho de Vida 7, Expressão 7, Ano Pessoal 7 e Desafio 0. Em 08/12/2026 aprovou o texto integral do Caminho de Vida 11 na versão 0.5 e, no mesmo dia, os Caminhos de Vida 2 e 4 na versão 0.2, os Caminhos 6 e 22 na revisão 03, e o Caminho 33 no texto da 0.2 mantido na revisão 03, com a omissão registrada em [LIFE_PATH_33_EDITORIAL_ANALYSIS_2026-12-08.md](methodology/LIFE_PATH_33_EDITORIAL_ANALYSIS_2026-12-08.md). No mesmo dia aprovou os Pináculos 1 a 9 e 11 na versão 0.5, registrados em [PINNACLES_ENTRIES_DECISION_RECORD.md](methodology/PINNACLES_ENTRIES_DECISION_RECORD.md). Os Pináculos 22 e 33 não entram nessa aprovação. Em 09/12/2026 aprovou o Caminho de Vida 1 e, no mesmo dia, o Caminho de Vida 3, ambos na versão 0.1, o Caminho de Vida 5 na revisão 01, o Caminho de Vida 8 na revisão 02 e o Caminho de Vida 9 na versão 0.1, registrados em [LIFE_PATHS_BATCH_3_DECISION_RECORD.md](methodology/LIFE_PATHS_BATCH_3_DECISION_RECORD.md). No mesmo dia aprovou as Expressões 1, 2, 3, 4, 5, 6, 8, 9, 11, 22 e 33 na versão 0.1, registradas em [EXPRESSION_ENTRIES_DECISION_RECORD.md](methodology/EXPRESSION_ENTRIES_DECISION_RECORD.md). A Expressão 7 permanece a do lote-piloto. Essas aprovações não publicam o catálogo e não alteram `METHODOLOGY_STATUS`.

Os textos futuros são organizados por metodologia, versão, tema, número e idioma. O formato da versão continua em P20. Cada indicador tem interpretação própria. O mesmo número não compartilha texto entre temas. Mestre preservado tem texto próprio. A raiz pode ser explicada nesse texto e não substitui o mestre. Vazio e incompleto não recebem interpretação numérica. Não há texto para resultado recusado pela ADR do indicador, nem para trimestre, dia de calendário, pináculo vigente ou desafio vigente.

Nenhum verbete entra no catálogo sem aprovação humana explícita. Pesquisa e redação não publicam o texto. Cada texto terá estado editorial identificável. Aprovação editorial não altera fórmula.

A primeira leva não cria texto de combinação. Leitura cruzada fica em P18-B. Não se infere causalidade entre indicadores.

O português é a referência editorial. Espanhol e inglês serão adaptações fiéis do português aprovado, sem interpretação nova, sem omissão de distinção e sem mudança de sentido. Inglês de fonte não é texto do produto.

P18-A é o catálogo individual. Os cinco textos do lote-piloto, os cinco Caminhos do lote 2, os Caminhos de Vida 1 e 3 da versão 0.1, o Caminho de Vida 5 da revisão 01, o Caminho de Vida 8 da revisão 02, o Caminho de Vida 9 da versão 0.1, os Pináculos 1 a 9 e 11 da versão 0.5 e as Expressões 1, 2, 3, 4, 5, 6, 8, 9, 11, 22 e 33 da versão 0.1 estão aprovados e não publicados. O que ainda falta está contado em [REMAINING_ENTRIES_INVENTORY.md](methodology/REMAINING_ENTRIES_INVENTORY.md). P18-B é a interpretação integrada e a síntese. Terá especificação própria antes de qualquer texto. Poderá nomear convergência, complementaridade e tensão. Não poderá inventar causalidade, diagnóstico psicológico nem afirmação determinista. A síntese será concisa.

Ficam fora do catálogo: dívida cármica como capítulo, número de ponte, atitude, maturidade, essência, trânsitos, desafio diário e Pirâmide Numerológica.

O catálogo em `numerology/interpretation` permanece vazio.

## P19. Trilha de auditoria do cálculo

Status: resolvida. Decisões em [0011](decisions/0011-reducao-por-indicador.md), [0016](decisions/0016-reducao-expressao-alma-personalidade.md), [0017](decisions/0017-estados-dos-indicadores-do-nome.md), [0018](decisions/0018-data-de-nascimento.md), [0019](decisions/0019-caminho-de-vida.md), [0020](decisions/0020-dia-de-nascimento.md), [0021](decisions/0021-ciclos-de-vida.md), [0022](decisions/0022-pinaculos.md), [0023](decisions/0023-desafios.md), [0024](decisions/0024-temporalidade-dos-desafios.md), [0025](decisions/0025-temporalidade-dos-pinaculos.md), [0026](decisions/0026-ano-pessoal.md), [0027](decisions/0027-mes-pessoal-e-dia-pessoal.md) e [0028](decisions/0028-recorte-do-trimestre.md), com o nome em [0008](decisions/0008-nome-de-nascimento.md) e o Y em [0009](decisions/0009-classificacao-do-y.md).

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

Essa trilha não guarda o dia da transição, o horário, o fuso, a cúspide do Ano Pessoal nem o Pináculo vigente de uma data de consulta. A omissão do vigente é a decisão [0025](decisions/0025-temporalidade-dos-pinaculos.md). Data incompleta ou inválida fica sem número de pináculo e sem `T`. Os indicadores do nome não dependem dessa data.

A trilha dos Desafios, quando a data foi aceita, guarda em separado:

- a data de nascimento de origem
- o mês, o dia e o ano extraídos
- a sequência de redução de cada parte até um dígito, com a marca de que 11, 22 ou 33 foram reduzidos só neste indicador
- os quatro resultados da diferença absoluta
- a marca de que um resultado 0 é número, e não `empty`
- a marca de que o terceiro resultado é o principal
- a versão da metodologia

Essa trilha não guarda idade de início, idade de término, dia de fronteira, horário, fuso nem um desafio vigente. A omissão do vigente é a decisão [0024](decisions/0024-temporalidade-dos-desafios.md). Data incompleta ou inválida fica sem número de desafio. Os indicadores do nome não dependem dessa data.

A trilha do Ano Pessoal, quando a data foi aceita e o ano de referência está no intervalo oferecido, guarda em separado:

- o mês e o dia de nascimento
- o ano de referência, com quatro algarismos
- a soma original
- as etapas da redução
- o dígito final, de 1 a 9

Essa trilha não guarda 11, 22 ou 33 como resultado, Número de Sol, partes reduzidas antes da soma, cúspide, hora, fuso nem um Ano Pessoal vigente. A omissão do vigente e da cúspide é a decisão [0026](decisions/0026-ano-pessoal.md). Ano anterior ao nascimento não é oferecido: essa recusa é de produto e não produz número. Data incompleta ou inválida fica sem Ano Pessoal. Os indicadores do nome não dependem dessa data.

A trilha do Mês Pessoal e a do Dia Pessoal, quando a data de nascimento foi aceita, a data consultada é válida e o ano está no intervalo oferecido, guardam em separado:

- o mês e o dia de nascimento
- o ano de referência, com quatro algarismos
- o mês civil inteiro, de 1 a 12, com dezembro como 12
- o dia civil inteiro, no Dia Pessoal
- a soma longa, as etapas e o dígito de 1 a 9

Essas trilhas não guardam 11, 22 ou 33 como resultado, a forma curta como cálculo, cúspide individual, hora, fuso nem vigente. A omissão é a decisão [0027](decisions/0027-mes-pessoal-e-dia-pessoal.md). Ano anterior ao nascimento não é oferecido. Data consultada inválida ou incompleta fica sem número. Os indicadores do nome não dependem dessa consulta.

A trilha do trimestre, quando a data de nascimento foi aceita e o ano escolhido está no intervalo oferecido, guarda em separado:

- o ano civil escolhido pela pessoa
- o índice do trimestre escolhido, de 1 a 4
- os três meses civis desse período
- a trilha de Mês Pessoal de cada um, pela decisão [0027](decisions/0027-mes-pessoal-e-dia-pessoal.md)

Essa trilha não guarda soma dos três dígitos, número trimestral, data atual como seletor, aniversário, compra, renovação, assinatura, hora, fuso nem vigente. A omissão é a decisão [0028](decisions/0028-recorte-do-trimestre.md). Ano anterior ao nascimento não é oferecido. Data de nascimento incompleta ou inválida fica sem os três meses. Os indicadores do nome não dependem dessa consulta.

A forma física das colunas espera a persistência. O vocabulário do estado dos indicadores do nome já está fechado: `empty`, `incomplete`, `calculated` e `rejected`. Ver [0017](decisions/0017-estados-dos-indicadores-do-nome.md). O esquema do identificador de versão continua em P20.

## P20. Esquema de versão

Status: pendente.

A proposta de revisão está em [P20_VERSIONING_PROPOSAL.md](methodology/P20_VERSIONING_PROPOSAL.md). Ela não aceita esta pendência e não preenche versão no motor.

Decidir:

- Como a versão da metodologia é identificada
- Como a versão do cálculo é identificada
- Se as duas versões andam juntas ou podem divergir
- Qual mudança obriga uma versão nova: regra, texto, correção de bug, tradução
- O que um relatório antigo continua mostrando depois de uma versão nova

Enquanto o esquema não existir, o motor não publica número de versão. O carimbo de relatório só exige que as versões estejam presentes; não inventa o formato.

## Implementação interna e o que continua proibido

A decisão [0031](decisions/0031-implementacao-interna-do-motor.md) autoriza só o código interno dos sete indicadores do MVP. Não muda `METHODOLOGY_STATUS`, não aprova a P20 e não libera resultado para a aplicação. A decisão [0004](decisions/0004-motor-bloqueado.md) continua a bloquear a API pública enquanto o status for `pending`.

### Autorizado pela decisão 0031

- Implementação interna dos cálculos dos sete indicadores do MVP: Expressão, Alma, Personalidade, Caminho de Vida, Ciclos de Vida, Pináculos e Desafios
- Criação de módulos e testes em `engine/internal`
- Composição de leituras exclusivamente internas
- Manutenção desse motor fora da API pública e da aplicação: `engine/index.ts` não importa nem exporta o módulo interno

Essa exceção não cobre indicador fora desses sete grupos, não escolhe ciclo, pináculo ou desafio vigente, e não inclui as faixas etárias da decisão [0030](decisions/0030-apresentacao-interpretativa-das-faixas-dos-desafios.md) no motor.

### Continua proibido enquanto `METHODOLOGY_STATUS` for `pending`

- Disponibilizar resultados reais na interface
- Expor resultados por API
- Liberar relatórios com resultados reais
- Habilitar persistência definitiva de análises
- Publicar comercialmente a análise numerológica
- Implementar, mesmo por dentro, indicador ou fórmula ainda sem decisão correspondente. O recorte do trimestre está na decisão [0028](decisions/0028-recorte-do-trimestre.md) e permanece sem código
- Copiar uma fórmula “clássica” para o código como padrão provisório
- Preencher interpretação com texto de exemplo que pareça resultado real
- Gerar um PDF que apresente números ainda não especificados

A implementação matemática interna e a aprovação metodológica que autoriza disponibilizar resultados continuam atos distintos.
