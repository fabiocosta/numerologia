# Proposta — ciclos de vida

Status: **aceita em 07/12/2026**. A investigação abaixo começou como proposta e permanece no arquivo. A aprovação dos 13 itens da seção 6.6 foi formalizada na ADR [0021](../decisions/0021-ciclos-de-vida.md). O motor permanece `pending`. Nenhum cálculo foi implementado. O status geral da metodologia não muda com este arquivo.

As contas abaixo foram conferidas como ilustração e, depois da aprovação, como especificação em [TEST_CASES.md](TEST_CASES.md). Não são resultado do produto. Nada disto entra no motor.

A consolidação de 2026-12-07 adotou a hierarquia pedida pelo usuário, e essa hierarquia foi aprovada com os 13 itens. Hans Decoz é a referência principal. A ABRAN é a referência brasileira de comparação. Goodwin e as outras escolas permanecem consulta. A hierarquia não afirma que a página atual de Decoz resolva as divergências internas do autor nem que coincida com a ABRAN.

## 1. Objetivo e hierarquia

O indicador do produto é o que Decoz chama Period Cycles. Há três números, vindos do mês, do dia e do ano, e um intervalo para cada um. Pináculos, desafios e ano pessoal não são este indicador. P12 a P18 não começam aqui.

Hierarquia da proposta candidata:

1. Página atual *Period Cycles*, [worldnumerology.com/numerology-period-cycles](https://www.worldnumerology.com/numerology-period-cycles/), e o quadro [numerology-period-cycles.png](https://www.worldnumerology.com/images/numerology-period-cycles.png). A página diz que a idade exata da passagem está no quadro.
2. Outras publicações de Decoz, entre elas a fórmula da página [do-your-own-reading](https://www.worldnumerology.com/do-your-own-reading/): o primeiro ciclo dura 36 anos menos o Caminho reduzido a um dígito, e o segundo dura 27 anos. São complemento. Entram no candidato só no ponto em que reproduzem o quadro. Onde não reproduzem, ficam registradas e ficam de fora.
3. Hans Decoz com Tom Monte, *Numerology: Key to Your Inner Self*, edição Perigee de 2002, páginas impressas 213–214. Referência histórica. A faixa de idades e a frase do ano pessoal mais próximo do 29.º aniversário permanecem divergência. Esta investigação não obteve digitalização própria dessas páginas. As mesmas células, sem linha 33, estão em freetarot.com, que não cita o livro.
4. Roberto Machado, presidente fundador da ABRAN, *Numerologia Pitagórica: como interpretar o mapa numerológico natal*, 6.ª edição, São Paulo, Machado, 2014, ISBN 85-900752-1-6. Referência comparativa brasileira. As páginas lidas em abran.com.br não publicam as idades. A comparação usa os rótulos do manual: primeiro ciclo até a idade 28, segundo dos 29 aos 56, terceiro a partir dos 57.
5. Matthew Oliver Goodwin, *Numerology: The Complete Guide*, Newcastle, 1981, volume 2, capítulo 28, e as demais escolas já citadas nas revisões anteriores. Comparação adicional. Não entram no candidato.

Este arquivo não reabre a data válida, [0018](../decisions/0018-data-de-nascimento.md), o Caminho de Vida, [0019](../decisions/0019-caminho-de-vida.md), nem o Dia de Nascimento, [0020](../decisions/0020-dia-de-nascimento.md). Data incompleta ou inválida não produz ciclo.

## 2. Modelo candidato

O texto desta seção foi o candidato. Em 07/12/2026 o usuário o aprovou. A regra vigente é a ADR [0021](../decisions/0021-ciclos-de-vida.md). O candidato segue a página atual e o quadro. Não mistura o livro de 2002, a ABRAN nem Goodwin na mesma regra.

### 2.1 Números

Três ciclos, nesta ordem:

- O primeiro é o mês, reduzido a um dígito ou a 11. Janeiro a setembro já são o próprio número. Outubro, 10, segue para 1. Novembro permanece 11. Dezembro, 12, segue para 3.
- O segundo é o dia, reduzido a um dígito, a 11 ou a 22. O dia 11 e o dia 22 permanecem. O dia 29 segue para 11 e para. O dia 22 do mês não existe como mês, e por isso não há primeiro ciclo 22.
- O terceiro é o ano, reduzido a um dígito, a 11 ou a 22.

13, 14, 16 e 19 não são o número do ciclo. São passos da soma, quando aparecem, e seguem até um dígito. A página atual pede dígito ou mestre. Esses quatro não estão na lista de mestres do indicador.

A página lista significado para 11 no primeiro ciclo e para 11 e 22 no segundo e no terceiro. Os relatórios do mesmo domínio gravados nas revisões anteriores conservam novembro como 11, o dia 11 como segundo ciclo 11 e o ano que soma 22 como terceiro ciclo 22. O candidato conserva 11 e 22 nos três ciclos. Não reduz o 11 do primeiro ciclo a 2. Essa redução é de Goodwin, não da página atual.

### 2.2 O 33

O quadro não tem linha 33. As listas de significado da página não têm entrada 33. Decoz não publicou, nesse material, o que fazer com um ciclo 33 nem com um Caminho 33.

O candidato trata o 33 em duas decisões separadas, as duas explícitas e as duas sem célula no quadro:

- Como número do ciclo, 33 não para. A soma segue para 6. A justificativa é a lista que a página publica: 11 e 22 param, 33 não está nela. Não é uma frase de Decoz sobre o 33.
- Como duração, o quadro põe o Caminho 11 na mesma linha do 2 e o Caminho 22 na mesma linha do 4. A página da fórmula pede o Caminho reduzido a um dígito antes da subtração. Estender esse padrão ao 33 usa a raiz 6 e a linha do 6, transição aos 30 e segunda transição aos 57. É extrapolação. O usuário a aprovou em 07/12/2026. O quadro continua sem essa linha. A aprovação não a transforma em célula de Decoz.

O ano 6999 é o menor ano aceito cuja soma é 33. Pela ADR 0019 o componente do Caminho permanece 33. Pelo candidato, o terceiro ciclo é 6. As duas políticas convivem porque a ADR 0019 não se transfere a ciclos.

### 2.3 Duração — o quadro é a regra

O quadro repete um inteiro como fim de uma coluna e início da seguinte. A diferença entre os dois extremos é 27 em todas as linhas. Os relatórios dizem «lasts until age» esse inteiro, e o segundo «until» é o mesmo inteiro mais 27.

| Caminho | Primeira transição, `T` | Segunda transição, `T + 27` | Última idade completa do 1.º | Última idade completa do 2.º |
| --- | --- | --- | --- | --- |
| 1 | 26 | 53 | 25 | 52 |
| 2 | 34 | 61 | 33 | 60 |
| 3 | 33 | 60 | 32 | 59 |
| 4 | 32 | 59 | 31 | 58 |
| 5 | 31 | 58 | 30 | 57 |
| 6 | 30 | 57 | 29 | 56 |
| 7 | 29 | 56 | 28 | 55 |
| 8 | 28 | 55 | 27 | 54 |
| 9 | 27 | 54 | 26 | 53 |
| 11 | 34, a mesma linha do 2 | 61 | 33 | 60 |
| 22 | 32, a mesma linha do 4 | 59 | 31 | 58 |
| 33 | sem linha no quadro. A regra aprovada extrapola 30 | 57, pela mesma extrapolação | 29 | 56 |

`T` é a idade da transição: a idade completa em que o ciclo seguinte começa. A última idade completa do ciclo anterior é `T − 1`. O segundo ciclo cobre as idades `T` a `T + 26`. São 27 idades, e 27 anos entre os dois aniversários de fronteira. O terceiro não tem idade final.

Essa leitura é a do quadro e dos relatórios. Se `T` fosse a última idade incluída no ciclo anterior, o intervalo escrito «31–58» no Caminho 5, com os dois extremos incluídos, teria 28 idades. O texto pede 27 anos. `58 − 31 = 27` fecha quando 31 e 58 são as fronteiras.

A fórmula `36 − d`, com `d` de 1 a 9, reproduz `T` nos dígitos 2, 3, 4, 5, 6, 7, 8 e 9. Nesses dígitos a fórmula é um resumo do quadro, não uma segunda regra. Não substitui o quadro.

Não reproduz o Caminho 1. `36 − 1 = 35`. O quadro diz 26. O candidato usa 26. A fórmula fica registrada ao lado.

Não se subtrai o mestre. `36 − 11 = 25` e `36 − 22 = 14` não estão no quadro. A linha 11 é 34, que é `36 − 2`. A linha 22 é 32, que é `36 − 4`. `36 − 11 = 25` coincide com o extremo de baixo da faixa do livro de 2002. O 2 está na mesma faixa do livro, e `36 − 2 = 34`. A coincidência não é a regra do livro nem a do quadro.

A frase da própria página, «primeiro ano pessoal 1 no dia ou depois do 27.º aniversário», também não reproduz o quadro. No modelo em que o ano pessoal do ano de nascimento é o dígito `d`, e o ano pessoal 1 ocorre quando a idade completada `A` satisfaz `A ≡ 1 − d` (módulo 9), a primeira idade `A ≥ 27` é `T + 1` em todos os dígitos de 1 a 9. A página manda consultar o quadro para a idade exata. O candidato segue o quadro. A frase fica como divergência da mesma página, não como idade do candidato. O modelo do ano pessoal não define P14.

### 2.4 Caminhos 1 e 2

São os dois pontos em que as publicações de Decoz mais se afastam. O candidato não faz média entre elas.

Caminho 1. O quadro diz 26 e 53. O livro de 2002 diz 26–27 e 53–54. A fórmula diz 35 e, 27 anos depois, 62. No modelo da seção 2.3, o ano pessoal 1 em ou depois dos 27 cai na idade 27, e o mais próximo dos 29 também cai na idade 27. O quadro e o livro ficam a um ano. A fórmula fica a nove anos do quadro. O candidato usa o quadro: transição aos 26, terceira aos 53.

Caminho 2. O quadro diz 34 e 61. A fórmula `36 − 2` diz o mesmo 34. O livro diz 25–26 e 52–53. No modelo da seção 2.3, a idade em ou depois dos 27 é 35, e a mais próxima de 29 é 26. 26 é o extremo de cima do livro. 35 não é o quadro nem o livro. A distância entre o quadro e o livro é de oito anos no extremo de baixo. Nenhuma leitura de «um ano a mais» transforma 25 em 34. O candidato usa o quadro: transição aos 34, terceira aos 61. O 11 vai na mesma linha.

Caminho 3, para não deixar a outra ruptura só no texto. O quadro e a fórmula dizem 33. O livro diz 33–34. A frase dos 27, no modelo, dá 34, o extremo de cima do livro. A frase do 29.º aniversário dá 25, porque as idades de ano pessoal 1 são 7, 16, 25 e 34, e `|25 − 29| = 4` enquanto `|34 − 29| = 5`. A tabela do livro não obedece, nesse dígito, a frase que lhe foi associada. O candidato usa 33, que é o quadro.

### 2.5 Fronteiras

Quatro coisas distintas:

- Duração matemática do segundo ciclo: 27 anos entre as duas fronteiras do quadro.
- Idade de transição: `T`, a idade completa em que o ciclo seguinte começa.
- Última idade completa do ciclo anterior: `T − 1`.
- Primeiro dia do ciclo seguinte: o dia em que a idade completa passa a ser `T`.

O quadro e a frase «until age» nomeiam a idade. Não nomeiam o dia. Goodwin nomeia 1.º de janeiro do ano pessoal 1. O manual da ABRAN também não nomeia o dia do ciclo. O ano pessoal da ABRAN muda no aniversário; essa frase é do ano pessoal, e o candidato não a transporta.

A candidata de implementação é o aniversário. No dia do aniversário a idade nova já vale. Na véspera vale a anterior. Não há hora nem fuso, pela ADR 0018. Esta escolha é convenção de implementação. Não é uma frase de Decoz. 1.º de janeiro permanece comparação, fora do candidato.

No Caminho 5, a convenção dá: último ano do primeiro ciclo na idade 30; transição na idade 31; primeiro dia do segundo ciclo no 31.º aniversário; último ano do segundo na idade 57; primeiro dia do terceiro no 58.º aniversário.

### 2.6 29 de fevereiro

Nenhuma fonte desta hierarquia diz o que fazer quando o aniversário de transição cairia em 29 de fevereiro e o ano não é bissexto. A decisão continua pendente. As duas alternativas:

- 28 de fevereiro. A idade nova e o ciclo novo começam no último dia de fevereiro.
- 1.º de março. Em 28 de fevereiro a idade ainda é a anterior, porque o aniversário que falta ainda não ocorreu. O primeiro dia depois da lacuna é 1.º de março.

A regra aprovada em 07/12/2026 é 1.º de março. A idade completa deste modelo conta aniversários já ocorridos. Em 28 de fevereiro de um ano comum, 29 de fevereiro não ocorreu. 1.º de março é o primeiro dia em que essa data já ficou para trás. A limitação permanece: há leis civis que usam 28 de fevereiro, o produto não tem lugar de nascimento para escolher uma lei, e Decoz não trata o caso. A regra é convenção de calendário aprovada, não uma frase de Decoz. 28 de fevereiro foi a alternativa rejeitada.

`2000-02-29` tem ciclos 2, 11 e 2, Caminho 6, `T = 30`. O 30.º aniversário cairia em `2030-02-29`, e 2030 não é bissexto. Pela recomendação, o segundo ciclo começaria em `2030-03-01`. Pela outra alternativa, em `2030-02-28`. Em `2030-02-28` as duas já discordam do ciclo vigente. O 57.º aniversário cairia em `2057-02-29`, também inexistente. A mesma escolha se repete. `1900-02-29` não é data aceita.

## 3. O que fica de fora do candidato

O livro de 2002 imprime uma faixa de um ano. O segundo par é o primeiro mais 27. Se o extremo de cima for o início do ciclo seguinte, o livro começa o segundo ciclo um ano depois do quadro nos Caminhos 1 e 3 a 9, e oito anos antes no Caminho 2 e no 11. Se o extremo de baixo fosse a transição, o livro coincidiria com o quadro nos Caminhos 1 e 3 a 9 e continuaria divergindo no 2. O cabeçalho do livro nomeia os dois números. Nenhuma das duas leituras entra no candidato. Os exemplos usam o extremo de cima como início e dizem isso no nome da linha.

A ABRAN, no manual de 2014, não varia com o Caminho. O primeiro número é a soma do mês, como em Decoz. A idade não é a de Decoz. O segundo ciclo do manual, dos 29 aos 56, com o terceiro a partir dos 57, tem 28 anos entre o 29.º aniversário e o 57.º. O segundo ciclo de Decoz tem 27 anos entre as fronteiras. Uma idade igual numa das duas fronteiras não confirma a outra.

Goodwin começa o segundo período em 1.º de janeiro. O quadro dele, no primeiro corte, acompanha o par do livro de 2002 nos Caminhos 1, 2, 5, 6, 7, 8 e 9, e não acompanha nos Caminhos 3, 4 e 22. No Caminho 4 o segundo período de Goodwin não dura 27 anos. Fica como comparação. O exemplo `1990-01-30` mostra o dia em que o 1.º de janeiro e o aniversário do quadro não estão no mesmo ciclo.

## 4. Decoz atual e ABRAN, Caminho por Caminho

A idade Decoz é a do quadro atual, na leitura em que esse inteiro é a transição. A idade ABRAN é 29 para o segundo ciclo e 57 para o terceiro, em todo Caminho. A diferença é a idade Decoz menos a idade ABRAN. Número positivo: Decoz muda depois. Número negativo: Decoz muda antes.

O terceiro de Decoz é `T + 27`. O terceiro da ABRAN é 57. Como o bloco do meio de Decoz tem 27 anos e o da ABRAN tem 28, a diferença do terceiro é a diferença da primeira transição menos 1. Quando a primeira coincide, o terceiro ainda difere por um ano.

| Caminho | 1.ª transição Decoz | 1.ª transição ABRAN | Diferença | 3.º ciclo Decoz | 3.º ciclo ABRAN | Diferença | Classificação |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 26 | 29 | −3 | 53 | 57 | −4 | as duas diferentes |
| 2 | 34 | 29 | +5 | 61 | 57 | +4 | as duas diferentes |
| 3 | 33 | 29 | +4 | 60 | 57 | +3 | as duas diferentes |
| 4 | 32 | 29 | +3 | 59 | 57 | +2 | as duas diferentes |
| 5 | 31 | 29 | +2 | 58 | 57 | +1 | as duas diferentes |
| 6 | 30 | 29 | +1 | 57 | 57 | 0 | só o terceiro coincide |
| 7 | 29 | 29 | 0 | 56 | 57 | −1 | só a primeira coincide |
| 8 | 28 | 29 | −1 | 55 | 57 | −2 | as duas diferentes |
| 9 | 27 | 29 | −2 | 54 | 57 | −3 | as duas diferentes |
| 11 | 34 | 29 | +5 | 61 | 57 | +4 | as duas diferentes |
| 22 | 32 | 29 | +3 | 59 | 57 | +2 | as duas diferentes |

Nenhuma linha tem as duas idades iguais ao mesmo tempo. O Caminho 7 não confirma Decoz: a primeira idade é a mesma e o terceiro não é. O Caminho 6 não confirma Decoz: o terceiro é o mesmo e a primeira não é. O Caminho 33 não entra na tabela. O quadro não tem linha, e a ABRAN não usa o Caminho para a idade.

## 5. Exemplos, um modelo por linha

Cada tabela tem cinco linhas nomeadas. Datas iguais em duas linhas mostram que aqueles dois enunciados, nessa data, caem no mesmo dia. Não fundem os enunciados.

Linhas:

- **Decoz atual.** Quadro, `T` como idade de transição, primeiro dia no aniversário. Convenção de implementação no dia, não na idade.
- **36 − d.** Fórmula complementar, `d` já reduzido a um dígito, esse resultado lido como idade de transição. No Caminho 11, `d = 2`. `36 − 11` não é esta linha.
- **Frase dos 27.** Primeira idade maior ou igual a 27 com ano pessoal 1, no modelo da seção 2.3. Não é o quadro.
- **Livro 2002.** Extremo de cima da faixa como início do ciclo seguinte. O terceiro começa 27 anos depois. O Caminho 33 não tem linha.
- **ABRAN.** Segundo ciclo na idade 29, terceiro na idade 57, qualquer que seja o Caminho.

A última idade completa do ciclo anterior é a idade de transição menos 1, em todas as linhas. A coluna não se repete.

### `1999-09-09` — Caminho 1

Ciclos 9, 9 e 1. Caminho 1. Quatro idades diferentes. O número do primeiro e o do segundo são os dois 9. A data do ciclo vigente não aparece no número. Tem de estar na trilha.

| Modelo | Transição | 1.º dia do 2.º | 2.ª transição | 1.º dia do 3.º |
| --- | --- | --- | --- | --- |
| Decoz atual | 26 | `2025-09-09` | 53 | `2052-09-09` |
| 36 − d | 35 | `2034-09-09` | 62 | `2061-09-09` |
| Frase dos 27 | 27 | `2026-09-09` | 54 | `2053-09-09` |
| Livro 2002 | 27 | `2026-09-09` | 54 | `2053-09-09` |
| ABRAN | 29 | `2028-09-09` | 57 | `2056-09-09` |

### `1950-09-04` — Caminho 1, o número muda

Ciclos 9, 4 e 6. Caminho 1. Em `1980-09-04`, idade 30: Decoz atual já está no segundo ciclo, número 4. A fórmula 35 ainda está no primeiro, número 9. A ABRAN também já está no segundo, desde os 29, número 4. A mesma idade 30 não é o mesmo ciclo em todas as linhas.

| Modelo | Transição | 1.º dia do 2.º | 2.ª transição | 1.º dia do 3.º |
| --- | --- | --- | --- | --- |
| Decoz atual | 26 | `1976-09-04` | 53 | `2003-09-04` |
| 36 − d | 35 | `1985-09-04` | 62 | `2012-09-04` |
| Frase dos 27 | 27 | `1977-09-04` | 54 | `2004-09-04` |
| Livro 2002 | 27 | `1977-09-04` | 54 | `2004-09-04` |
| ABRAN | 29 | `1979-09-04` | 57 | `2007-09-04` |

### `2009-03-15` — Caminho 2

Ciclos 3, 6 e 11. Caminho 2. O quadro e a fórmula dizem 34. O livro diz 26. A frase dos 27 diz 35. A ABRAN diz 29. São quatro idades.

| Modelo | Transição | 1.º dia do 2.º | 2.ª transição | 1.º dia do 3.º |
| --- | --- | --- | --- | --- |
| Decoz atual | 34 | `2043-03-15` | 61 | `2070-03-15` |
| 36 − d | 34 | `2043-03-15` | 61 | `2070-03-15` |
| Frase dos 27 | 35 | `2044-03-15` | 62 | `2071-03-15` |
| Livro 2002 | 26 | `2035-03-15` | 53 | `2062-03-15` |
| ABRAN | 29 | `2038-03-15` | 57 | `2066-03-15` |

### `1994-11-22` — Caminho 11, a mesma linha do 2

Ciclos 11, 22 e 5. Caminho 11, raiz 2. O quadro usa 34. O livro põe o 11 na faixa 25–26, e a linha abaixo usa o 26 como início. `36 − 11 = 25` daria `2019-11-22`. Essa conta não está na linha `36 − d`, porque a fórmula pede o dígito.

| Modelo | Transição | 1.º dia do 2.º | 2.ª transição | 1.º dia do 3.º |
| --- | --- | --- | --- | --- |
| Decoz atual | 34 | `2028-11-22` | 61 | `2055-11-22` |
| 36 − d, com `d = 2` | 34 | `2028-11-22` | 61 | `2055-11-22` |
| Frase dos 27, com `d = 2` | 35 | `2029-11-22` | 62 | `2056-11-22` |
| Livro 2002 | 26 | `2020-11-22` | 53 | `2047-11-22` |
| ABRAN | 29 | `2023-11-22` | 57 | `2051-11-22` |

### `1987-01-22` — Caminho 3

Ciclos 1, 22 e 7. Caminho 3. O quadro e a fórmula dizem 33. O livro e a frase dos 27 dizem 34. A ABRAN diz 29. O Dia de Nascimento é 22, igual ao segundo ciclo. O intervalo não pertence ao Dia de Nascimento.

| Modelo | Transição | 1.º dia do 2.º | 2.ª transição | 1.º dia do 3.º |
| --- | --- | --- | --- | --- |
| Decoz atual | 33 | `2020-01-22` | 60 | `2047-01-22` |
| 36 − d | 33 | `2020-01-22` | 60 | `2047-01-22` |
| Frase dos 27 | 34 | `2021-01-22` | 61 | `2048-01-22` |
| Livro 2002 | 34 | `2021-01-22` | 61 | `2048-01-22` |
| ABRAN | 29 | `2016-01-22` | 57 | `2044-01-22` |

### `1990-01-30` — Caminho 5

Ciclos 1, 3 e 1. Caminho 5. Em `2021-06-15` a idade completa é 31. Na linha Decoz atual o segundo ciclo já começou em 30 de janeiro, número 3. Na linha do livro e na frase dos 27, o segundo só começa em `2022-01-30`. Goodwin, no Caminho 5, ainda mantém o primeiro período até o fim de 2021 e começa o segundo em `2022-01-01`. Nesse 15 de junho, Goodwin e o candidato do quadro não estão no mesmo ciclo. Goodwin não é uma das cinco linhas.

| Modelo | Transição | 1.º dia do 2.º | 2.ª transição | 1.º dia do 3.º |
| --- | --- | --- | --- | --- |
| Decoz atual | 31 | `2021-01-30` | 58 | `2048-01-30` |
| 36 − d | 31 | `2021-01-30` | 58 | `2048-01-30` |
| Frase dos 27 | 32 | `2022-01-30` | 59 | `2049-01-30` |
| Livro 2002 | 32 | `2022-01-30` | 59 | `2049-01-30` |
| ABRAN | 29 | `2019-01-30` | 57 | `2047-01-30` |

### `2000-02-03` — Caminho 7

Ciclos 2, 3 e 2. Caminho 7. Decoz atual e ABRAN começam o segundo ciclo no mesmo dia, `2029-02-03`. O terceiro não: Decoz em `2056-02-03`, idade 56; ABRAN em `2057-02-03`, idade 57. A primeira idade igual não é a mesma regra.

| Modelo | Transição | 1.º dia do 2.º | 2.ª transição | 1.º dia do 3.º |
| --- | --- | --- | --- | --- |
| Decoz atual | 29 | `2029-02-03` | 56 | `2056-02-03` |
| 36 − d | 29 | `2029-02-03` | 56 | `2056-02-03` |
| Frase dos 27 | 30 | `2030-02-03` | 57 | `2057-02-03` |
| Livro 2002 | 30 | `2030-02-03` | 57 | `2057-02-03` |
| ABRAN | 29 | `2029-02-03` | 57 | `2057-02-03` |

### `1980-07-11` — Caminho 9

Ciclos 7, 11 e 9. Caminho 9. O quadro diz 27. A fórmula diz 27. O livro e a frase dos 27 dizem 28. A ABRAN diz 29. O dia 11 permanece no segundo ciclo, na página atual. Goodwin reduziria esse 11 do primeiro período se ele caísse no mês; aqui o 11 é o dia, segundo ciclo, e Goodwin o escreveria 11/2.

| Modelo | Transição | 1.º dia do 2.º | 2.ª transição | 1.º dia do 3.º |
| --- | --- | --- | --- | --- |
| Decoz atual | 27 | `2007-07-11` | 54 | `2034-07-11` |
| 36 − d | 27 | `2007-07-11` | 54 | `2034-07-11` |
| Frase dos 27 | 28 | `2008-07-11` | 55 | `2035-07-11` |
| Livro 2002 | 28 | `2008-07-11` | 55 | `2035-07-11` |
| ABRAN | 29 | `2009-07-11` | 57 | `2037-07-11` |

### `1985-12-31` — Caminho 3, dia 31

Ciclos 3, 4 e 5. Caminho 3.

| Modelo | Transição | 1.º dia do 2.º | 2.ª transição | 1.º dia do 3.º |
| --- | --- | --- | --- | --- |
| Decoz atual | 33 | `2018-12-31` | 60 | `2045-12-31` |
| 36 − d | 33 | `2018-12-31` | 60 | `2045-12-31` |
| Frase dos 27 | 34 | `2019-12-31` | 61 | `2046-12-31` |
| Livro 2002 | 34 | `2019-12-31` | 61 | `2046-12-31` |
| ABRAN | 29 | `2014-12-31` | 57 | `2042-12-31` |

### `1975-04-22` — Caminho 3, dia 22 e ano 22

Ciclos 4, 22 e 22. Caminho `4 + 22 + 22 = 48`, depois 12, depois 3.

| Modelo | Transição | 1.º dia do 2.º | 2.ª transição | 1.º dia do 3.º |
| --- | --- | --- | --- | --- |
| Decoz atual | 33 | `2008-04-22` | 60 | `2035-04-22` |
| 36 − d | 33 | `2008-04-22` | 60 | `2035-04-22` |
| Frase dos 27 | 34 | `2009-04-22` | 61 | `2036-04-22` |
| Livro 2002 | 34 | `2009-04-22` | 61 | `2036-04-22` |
| ABRAN | 29 | `2004-04-22` | 57 | `2032-04-22` |

### `1994-04-13` — Caminho 4

Ciclos 4, 4 e 5. O dia 13 segue para 4. O 13 não é o ciclo. Caminho 4.

| Modelo | Transição | 1.º dia do 2.º | 2.ª transição | 1.º dia do 3.º |
| --- | --- | --- | --- | --- |
| Decoz atual | 32 | `2026-04-13` | 59 | `2053-04-13` |
| 36 − d | 32 | `2026-04-13` | 59 | `2053-04-13` |
| Frase dos 27 | 33 | `2027-04-13` | 60 | `2054-04-13` |
| Livro 2002 | 33 | `2027-04-13` | 60 | `2054-04-13` |
| ABRAN | 29 | `2023-04-13` | 57 | `2051-04-13` |

### `1939-11-11` — Caminho 8

Ciclos 11, 11 e 22. Caminho 8. O livro, a frase dos 27 e a ABRAN começam o segundo ciclo em `1968-11-11`. O quadro começa em `1967-11-11`. O dia coincidente das três linhas não é o quadro, e o terceiro da ABRAN, `1996-11-11`, não é o terceiro do livro, `1995-11-11`.

| Modelo | Transição | 1.º dia do 2.º | 2.ª transição | 1.º dia do 3.º |
| --- | --- | --- | --- | --- |
| Decoz atual | 28 | `1967-11-11` | 55 | `1994-11-11` |
| 36 − d | 28 | `1967-11-11` | 55 | `1994-11-11` |
| Frase dos 27 | 29 | `1968-11-11` | 56 | `1995-11-11` |
| Livro 2002 | 29 | `1968-11-11` | 56 | `1995-11-11` |
| ABRAN | 29 | `1968-11-11` | 57 | `1996-11-11` |

### `6999-01-01` — ano 33, Caminho 8

Ano `6 + 9 + 9 + 9 = 33`. Se 33 não para, os ciclos são 1, 1 e 6. O componente do Caminho, pela ADR 0019, permanece 33. O Caminho é `1 + 1 + 33 = 35`, depois 8. A duração do quadro usa `d = 8`, transição aos 28. A linha do livro abaixo é a linha do Caminho 8, não uma linha 33.

| Modelo | Transição | 1.º dia do 2.º | 2.ª transição | 1.º dia do 3.º |
| --- | --- | --- | --- | --- |
| Decoz atual | 28 | `7027-01-01` | 55 | `7054-01-01` |
| 36 − d | 28 | `7027-01-01` | 55 | `7054-01-01` |
| Frase dos 27 | 29 | `7028-01-01` | 56 | `7055-01-01` |
| Livro 2002, linha do 8 | 29 | `7028-01-01` | 56 | `7055-01-01` |
| ABRAN | 29 | `7028-01-01` | 57 | `7056-01-01` |

### `2018-11-29` — três 11, Caminho 33

Ciclos 11, 11 e 11. Caminho 33, raiz 6. As linhas Decoz e `36 − d` abaixo são a extrapolação pela raiz 6, transição aos 30. Não há célula 33 no quadro nem no livro. A frase dos 27 também usa `d = 6`, e por isso também é extrapolação. O terceiro da extrapolação e o terceiro da ABRAN caem os dois na idade 57. A primeira transição não: 30 contra 29. É o mesmo desencontro do Caminho 6, e depende da extrapolação.

| Modelo | Transição | 1.º dia do 2.º | 2.ª transição | 1.º dia do 3.º |
| --- | --- | --- | --- | --- |
| Extrapolação do quadro pela raiz 6 | 30 | `2048-11-29` | 57 | `2075-11-29` |
| 36 − 6 | 30 | `2048-11-29` | 57 | `2075-11-29` |
| Frase dos 27, com `d = 6` | 31 | `2049-11-29` | 58 | `2076-11-29` |
| Livro 2002 | sem linha | — | sem linha | — |
| ABRAN | 29 | `2047-11-29` | 57 | `2075-11-29` |

`36 − 33 = 3` daria o segundo ciclo em `2021-11-29`. Não é linha do quadro nem da fórmula com dígito.

### `2000-02-29` — o aniversário que o ano comum não tem

Ciclos 2, 11 e 2. Caminho 6. `T = 30` no quadro. 2028 é bissexto: `2028-02-29` existe e é o aniversário de 28 anos, não a transição do quadro. 2029, 2030, 2031 e 2057 não são bissextos. As datas abaixo não existem. Por isso a tabela não as apresenta como primeiro dia.

| Modelo | Transição | Aniversário que não existe | 2.ª transição | Aniversário que não existe |
| --- | --- | --- | --- | --- |
| Decoz atual | 30 | `2030-02-29` | 57 | `2057-02-29` |
| 36 − d | 30 | `2030-02-29` | 57 | `2057-02-29` |
| Frase dos 27 | 31 | `2031-02-29` | 58 | `2058-02-29` |
| Livro 2002 | 31 | `2031-02-29` | 58 | `2058-02-29` |
| ABRAN | 29 | `2029-02-29` | 57 | `2057-02-29` |

A escolha do dia, ainda pendente, aplicada só à linha Decoz atual:

| Convenção | 1.º dia do 2.º ciclo | 1.º dia do 3.º ciclo | Em `2030-02-28` |
| --- | --- | --- | --- |
| 1.º de março, regra aprovada | `2030-03-01` | `2057-03-01` | idade 29, primeiro ciclo |
| 28 de fevereiro | `2030-02-28` | `2057-02-28` | idade 30, segundo ciclo |

A mesma escolha vale para as outras linhas quando o aniversário delas também não existe.

## 6. Resultado da consolidação

Esta seção registrou o candidato. Em 07/12/2026 os 13 itens da seção 6.6 foram aprovados e passaram à ADR [0021](../decisions/0021-ciclos-de-vida.md). O texto da investigação não foi apagado.

### 6.1 Modelo aprovado

Três ciclos: mês, dia e ano. 11 e 22 permanecem nos três. 33 não permanece como número do ciclo e segue para 6. A duração é a do quadro atual. `T` é a idade em que o ciclo seguinte começa. A última idade do ciclo anterior é `T − 1`. O segundo bloco tem 27 anos entre as fronteiras. O Caminho 1 usa 26, não 35. O Caminho 2 usa 34, não 25–26. O 11 usa a linha do 2. O 22 usa a linha do 4. O Caminho 33, na duração, usa a extrapolação aprovada pela raiz 6: transição aos 30 e segunda aos 57. Essa linha não foi publicada por Decoz. O primeiro dia do ciclo seguinte é o aniversário, como convenção de implementação. 29 de fevereiro em ano comum começa o ciclo novo em 1.º de março. 28 de fevereiro permanece no ciclo anterior. Nenhuma dessas três convenções é frase expressa de Decoz.

### 6.2 Decisões já sustentadas pela página atual

Sustentadas pela fonte. Ainda não aprovadas para o produto.

| Decisão | Onde a página atual a sustenta |
| --- | --- |
| Três ciclos, mês, dia e ano, nesta ordem | Texto *How to Find Your Period Cycles* |
| Novembro permanece 11. O segundo e o terceiro podem ser 11 ou 22 | Cálculo do mês e as listas de significado. Os relatórios do mesmo domínio repetem o 11 e o 22 |
| A idade da passagem é a do quadro, não uma idade única para todos | A página diz que a idade exata está no quadro |
| Nos dígitos 2 a 9, esse inteiro é `36 − d` | Conferência célula a célula. A fórmula, nesses dígitos, repete o quadro |
| O segundo intervalo entre as duas fronteiras tem 27 anos | Diferença dos extremos em todas as linhas, e a frase de que o segundo ciclo dura 27 anos |
| Caminho 11 na linha do 2. Caminho 22 na linha do 4 | Células do quadro |
| Caminho 1 no quadro é 26, não 35 | Célula do quadro contra `36 − 1` |
| Caminho 2 no quadro é 34, não 25–26 | Célula do quadro contra o livro |
| 33 não tem linha nem entrada de significado | Ausência no quadro e nas listas |

### 6.3 Itens que a fonte não fechava e o usuário aprovou

Estes pontos não estavam resolvidos por Decoz. Foram aprovados em 07/12/2026 e estão na ADR 0021. A tabela conserva o motivo, para a divergência não desaparecer.

| Ponto | O que foi aprovado | O que a fonte não disse |
| --- | --- | --- |
| Quadro atual como regra do produto | Aprovado | A página também traz a frase do ano pessoal 1, que não reproduz o quadro |
| Caminho 1 | 26 e 53. A fórmula 35 fica de fora e registrada | `36 − 1 = 35` continua publicado em outra página de Decoz |
| Caminho 2 | 34 e 61. A faixa 25–26 fica de fora e registrada | O livro de 2002 publica essa faixa |
| 33 como número do ciclo | Não para. Segue para 6 | Decoz não publicou essa frase |
| 33 na duração | Raiz 6, transição aos 30 e segunda aos 57. Extrapolação aprovada | Não há linha 33 no quadro |
| Primeiro dia | O aniversário. Convenção de implementação | O quadro não nomeia o dia |
| 29 de fevereiro em ano comum | 1.º de março. 28 de fevereiro fica no ciclo anterior | Nenhuma fonte consultada define o caso. 28 de fevereiro foi rejeitado |
| 13, 14, 16 e 19 | Não são o número do ciclo | Não há verbete próprio. Seguem da parada em 11, 22 ou dígito |
| Trilha | Registra a regra de duração aplicada, a idade de transição e o dia da fronteira temporal | Necessária para auditar Caminho 1, Caminho 2, Caminho 33 e 29 de fevereiro |

### 6.4 Divergências que permanecem visíveis

| Tema | Decoz atual | Livro de 2002 | ABRAN, manual de 2014 |
| --- | --- | --- | --- |
| Quem define a idade | O Caminho, pelo quadro | O Caminho, por uma faixa de um ano | Ninguém. A idade é fixa |
| Caminho 1 | 26 e 53 | 26–27 e 53–54 | 29 e 57 |
| Caminho 2 e 11 | 34 e 61 | 25–26 e 52–53 | 29 e 57 |
| Caminho 3 | 33 e 60 | 33–34 e 60–61 | 29 e 57 |
| Frase que não reproduz a própria tabela | «Em ou depois do 27.º» dá `T + 1` no modelo da seção 2.3 | «Mais próximo do 29.º» falha no Caminho 3: dá 25, a tabela diz 33–34 | Não usa ano pessoal para achar a idade do ciclo |
| Segundo ciclo | 27 anos entre as fronteiras | 27 anos entre os extremos correspondentes da faixa | Dos 29 aos 56, terceiro a partir dos 57: 28 anos entre os aniversários |
| 33 | Sem linha no quadro. A regra aprovada extrapola 30 e 57, as idades do Caminho 6, e não atribui essa linha a Decoz | Sem linha | Fora da lista 1 a 9, 11 e 22. A idade nem usa o Caminho |
| Dia da troca | Não está dito. O candidato propõe o aniversário | Não está dito | Não está dito para o ciclo |

### 6.5 Recomendação

A recomendação é o modelo da seção 2, com as limitações abaixo.

O quadro é a duração porque a própria página atual entrega a idade exata a ele. A fórmula `36 − d` permanece útil como resumo dos dígitos 2 a 9 e, pela raiz, das linhas 11 e 22. Substituir o quadro pela fórmula apagaria o Caminho 1, onde 35 e 26 são publicações do mesmo autor. O candidato recusa essa substituição.

A frase do ano pessoal 1 em ou depois do 27.º fica de fora da idade porque, no modelo escrito na seção 2.3, ela é o quadro mais um em todos os dígitos. A página, ao mesmo tempo, manda usar o quadro. Seguir o quadro não é híbrido. É obedecer à frase da página que aponta para a tabela, e registrar a outra frase como desencontrada.

O livro de 2002 fica histórico. No Caminho 2 a diferença é de oito anos. Não há ponte documental que faça 25–26 e 34 serem a mesma regra.

A ABRAN fica comparativa. O primeiro número, a soma do mês, é o mesmo tipo de conta. A idade é outra regra. O Caminho 7 iguala só a primeira transição. O Caminho 6 iguala só o terceiro. Nenhum Caminho iguala as duas. Tratar essa igualdade parcial como confirmação misturaria métodos.

O aniversário é a convenção de implementação do primeiro dia. A limitação é que Decoz não o escreveu. 1.º de janeiro, que Goodwin escreveu, fica de fora porque mudaria o ciclo vigente entre janeiro e o aniversário, como em `1990-01-30`.

1.º de março foi aprovado para 29 de fevereiro em ano comum, pela definição de idade completa. A limitação permanece: a fonte não trata o caso. 28 de fevereiro foi rejeitado e continua registrado como a alternativa que não entrou.

A extrapolação do Caminho 33 para a linha do 6 foi aprovada, pela analogia com as linhas 11 e 22 que o quadro publicou. A limitação permanece: a linha não existe no quadro. Não é afirmação de Decoz.

A aprovação criou a ADR 0021, atualizou a especificação e os casos de teste, e não liberou o motor.

### 6.6 Itens aprovados em 07/12/2026

O usuário aprovou os treze itens. A formalização é a ADR 0021. O item 13 é a trilha. Não implementar cálculo e não mudar o status global limita a formalização. Não é o conteúdo desse item.

1. Três ciclos, na ordem mês, dia, ano.
2. 11 e 22 permanecem nos três ciclos. O 11 do primeiro ciclo não reduz a 2.
3. 33 não é número do ciclo e segue para 6.
4. A duração do produto é o quadro atual de Decoz. O livro de 2002 e a ABRAN não entram na conta.
5. Caminho 1: transição aos 26, terceira aos 53. A fórmula 35 fica de fora.
6. Caminho 2: transição aos 34, terceira aos 61. A faixa 25–26 fica de fora. O Caminho 11 usa essa mesma linha.
7. Caminho 22: transição aos 32, a linha do 4.
8. Caminho 33 na duração: extrapolação aceita, transição aos 30 e segunda aos 57. Não é linha publicada por Decoz.
9. `T` é a idade em que o ciclo seguinte começa. A última idade completa do ciclo anterior é `T − 1`.
10. O primeiro dia do ciclo seguinte é o aniversário. Esta é convenção de implementação.
11. Nascimento em 29 de fevereiro, ano da transição não bissexto: 1.º de março. 28 de fevereiro permanece no ciclo anterior.
12. 13, 14, 16 e 19 não são o número do ciclo.
13. A trilha de auditoria registra a regra de duração aplicada, a idade de transição e o dia da fronteira temporal.

## 7. Fora desta proposta

A ADR 0021, a especificação e os casos de teste foram escritos depois da aprovação. Continuam fora:

- Implementar cálculo ou mudar `METHODOLOGY_STATUS`.
- P12, pináculos. A menção à realização da ABRAN e ao pináculo de Decoz só impede usar `36 − d` como se fosse, automaticamente, a regra dos ciclos.
- P13 a P18. O modelo do ano pessoal na seção 2.3 não define P14.
- Texto de interpretação dos ciclos.
