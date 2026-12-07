# 0021. Ciclos de Vida — estrutura, redução e duração

- Status: Aceita
- Data: 2026-12-07

## Contexto

P11 estava pendente. Em 07/12/2026 o usuário aprovou os 13 itens da seção 6.6 de [LIFE_CYCLES_PROPOSAL.md](../methodology/LIFE_CYCLES_PROPOSAL.md). A investigação, as fontes e as divergências permanecem nessa proposta. Esta decisão formaliza o que foi aprovado. Não escolhe pináculos, desafios, ano pessoal, mês pessoal, trimestre nem texto de interpretação.

A data válida vem da decisão [0018](0018-data-de-nascimento.md). O Caminho de Vida usado na duração vem da decisão [0019](0019-caminho-de-vida.md). A lista de mestres do Caminho não é transferida. O Dia de Nascimento, na decisão [0020](0020-dia-de-nascimento.md), também não é transferido. O segundo ciclo pode repetir o inteiro do Dia de Nascimento. Os indicadores continuam distintos. O motor não passa a `approved` por esta decisão.

## Decisão

Há três Ciclos de Vida, nesta ordem: o mês, o dia e o ano de uma data já aceita. São indicadores próprios. Não são pináculo, desafio, ano pessoal nem outro indicador.

Data incompleta ou inválida não produz ciclos, não produz idade de transição e não invalida Expressão, Alma nem Personalidade.

### Números

Cada componente reduz até um dígito de 1 a 9, ou até 11, ou até 22. Enquanto o valor for maior que 9 e não for 11 nem 22, é substituído pela soma dos algarismos. 11 e 22 permanecem nos três ciclos. O 11 do primeiro ciclo não reduz a 2. 33 não permanece: 3 + 3 = 6. 13, 14, 16 e 19 não são resultado. Seguem até um dígito e ficam na trilha quando aparecem como passo.

Mês: janeiro a setembro são o próprio número. Outubro, 10, segue para 1. Novembro permanece 11. Dezembro, 12, segue para 3. Não há mês 22, e por isso o primeiro ciclo não resulta em 22.

Dia: 11 e 22 permanecem. O dia 29 segue para 11. O dia 13 segue para 4. O dia 14 segue para 5. O dia 16 segue para 7. O dia 19 segue para 10 e depois para 1.

Ano: a mesma parada. Um ano cuja soma seja 33 segue para 6, mesmo quando o componente do Caminho, pela decisão 0019, permanece 33.

A raiz 2 ou 4 de um ciclo 11 ou 22 fica registrada e não substitui o número do ciclo.

### Duração

A duração é a tabela abaixo, a do quadro atual da página *Period Cycles* de Hans Decoz, na leitura em que o inteiro é a idade de transição. A fórmula `36 − d` não substitui a tabela. Onde ela repete a tabela, a regra continua sendo a tabela. Onde diverge, vale a tabela.

`T` é a idade completa em que o ciclo seguinte começa. A última idade completa do ciclo anterior é `T − 1`.

| Caminho de Vida | Primeira transição `T` | Segunda transição `T + 27` |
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

O Caminho 11 usa a linha do 2. O Caminho 22 usa a linha do 4. O Caminho 1 usa 26 e 53. Não usa 35 e 62. Os Caminhos 2 e 11 usam 34 e 61. Não usam a faixa 25–26 e 52–53 do livro de 2002. O Caminho 22 usa 32 e 59.

A linha do Caminho 33 é extrapolação aprovada pelo usuário em 07/12/2026. O quadro de Decoz não publica essa linha. A linha repete as idades do Caminho 6, que são as da raiz 6. Não é afirmação expressa de Decoz.

O Caminho que escolhe a linha é o resultado da decisão 0019. A raiz 2, 4 ou 6 desse Caminho não substitui o Caminho. Só identifica por que as linhas 11, 22 e 33 repetem as linhas 2, 4 e 6.

O primeiro ciclo vai do nascimento até a véspera do aniversário de idade `T`. O segundo começa nesse aniversário e vai até a véspera do aniversário de idade `T + 27`. O terceiro começa nesse segundo aniversário e não tem idade final. No aniversário de transição o ciclo novo já vigora. Na véspera vigora o anterior.

### Fronteira do dia

O primeiro dia do ciclo seguinte é o aniversário em que a idade completa passa a ser a idade de transição. Não é 1.º de janeiro. Esta fronteira é convenção de implementação aprovada. O quadro de Decoz nomeia a idade e não nomeia o dia. Não se atribui o aniversário a Decoz como frase publicada.

A idade completa numa data é o número de aniversários já ocorridos nessa data. No aniversário, a idade nova já vale.

### 29 de fevereiro

Se o nascimento é 29 de fevereiro e o ano da idade de transição é bissexto, o aniversário é 29 de fevereiro desse ano.

Se esse ano não é bissexto, o ciclo novo começa em 1.º de março. Em 28 de fevereiro a idade ainda é a anterior e o ciclo ainda é o anterior. Esta regra é convenção metodológica aprovada. As fontes consultadas não definem o caso. Não se atribui 1.º de março a Decoz.

A mesma regra vale para a segunda transição. `1900-02-29` não é data aceita e não produz ciclo.

### Hierarquia das fontes

1. Hans Decoz, página atual *Period Cycles* e o quadro dessa página: referência principal da duração e dos três números.
2. Outras publicações de Decoz, inclusive `36 − d`: complemento. Não substituem o quadro quando divergem.
3. Hans Decoz com Tom Monte, *Numerology: Key to Your Inner Self*, edição de 2002: referência histórica. A faixa de idades fica de fora da regra.
4. ABRAN, manual de Roberto Machado, 6.ª edição, 2014: referência brasileira comparativa. Não é regra de cálculo. As idades fixas 29 e 57 não entram.
5. Goodwin e as outras escolas citadas na proposta: comparação. Ficam de fora. O segundo período não começa em 1.º de janeiro.

As divergências permanecem na proposta. A extrapolação do Caminho 33, o aniversário como fronteira e a regra de 29 de fevereiro não são afirmações expressas de Decoz.

### Trilha

Quando a data foi aceita, a trilha guarda em separado a data de origem, o mês, o dia e o ano extraídos, a sequência de redução de cada um com o resultado intermediário quando houver, os três números, o mestre preservado quando o número for 11 ou 22, e a raiz 2 ou 4 sem substituir o número. Para uma data de consulta, guarda a idade completa e qual dos três ciclos essa idade seleciona. O formato da versão continua em P20.

A trilha também registra, como requisito da implementação futura, estes três elementos:

- A regra de duração aplicada. O registro nomeia a tabela desta decisão, a linha escolhida pelo Caminho da decisão 0019 e, quando o Caminho for 33, que a linha é a extrapolação aprovada da linha 6. `36 − d`, a faixa do livro de 2002 e as idades fixas da ABRAN não são a regra registrada.
- A idade de transição. O registro traz `T`, a idade completa em que o segundo ciclo começa, e `T + 27`, a idade em que o terceiro começa.
- O dia da fronteira temporal. O registro traz a data de calendário de cada uma das duas passagens. É o aniversário em que a idade completa passa a ser essa idade. Se o nascimento for 29 de fevereiro e o ano dessa passagem não for bissexto, a data registrada é 1.º de março. 28 de fevereiro não é essa data.

Uma data de consulta anterior ao nascimento não tem ciclo vigente. Data incompleta ou inválida não registra regra de duração, idade de transição nem dia de fronteira.

## Alternativas rejeitadas

- Tratar `36 − d` como a regra, e com ela levar o Caminho 1 a 35 e 62. O quadro aprovado diz 26 e 53.
- A faixa do livro de 2002. No Caminho 2 ela é 25–26, e o quadro é 34.
- As idades fixas da ABRAN, 29 e 57 para todo Caminho. Não reproduzem o quadro. Uma fronteira igual em um Caminho não confirma a outra.
- 1.º de janeiro, como em Goodwin.
- 28 de fevereiro como aniversário de quem nasceu em 29 de fevereiro, em ano comum.
- Reduzir o 11 do primeiro ciclo a 2.
- Preservar 33 como número do ciclo.
- Subtrair 11, 22 ou 33 de 36. `36 − 11 = 25` não é a linha 11.

## Consequências

P11 fica resolvida na especificação. P4 continua parcial: pináculos, desafios, ano pessoal e mês pessoal seguem sem política. P12 a P18 e P20 não recebem fórmula nem texto por esta decisão. A frase do ano pessoal usada na proposta para comparar idades não define P14.

Esta decisão não altera as decisões 0018, 0019 e 0020. Não libera o motor, não implementa cálculo e não muda o status global da metodologia.

## Fora desta decisão

Pináculos, desafios, ano pessoal, mês pessoal, trimestre, pináculo vigente, desafio vigente, interpretação, dívidas cármicas como capítulo e o formato da versão. A implementação no motor. A mudança de `METHODOLOGY_STATUS`.
