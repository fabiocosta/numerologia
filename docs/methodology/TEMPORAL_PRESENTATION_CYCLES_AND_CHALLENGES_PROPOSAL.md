# Proposta — apresentação temporal dos Ciclos de Vida e dos Desafios

Status: **registro de investigação**. Data: 2026-12-08. Em 08/12/2026 o usuário aprovou a apresentação interpretativa dos Desafios. A formalização é a ADR [0030](../decisions/0030-apresentacao-interpretativa-das-faixas-dos-desafios.md). A ADR [0024](../decisions/0024-temporalidade-dos-desafios.md) permanece: não há desafio vigente. A faixa adotada para o segundo desafio é a síntese dessa ADR, dos aproximadamente 30–35 até os 55–60 anos. A recomendação mais estreita da seção 7.3 não foi a decisão. A apresentação dos Ciclos de Vida continua a da ADR [0021](../decisions/0021-ciclos-de-vida.md). O restante deste arquivo permanece o exame anterior e não substitui a ADR 0030.

Este arquivo não implementa cálculo. `METHODOLOGY_STATUS` permanece `pending`.

A investigação não reabriu páginas externas. As faixas etárias citadas são as já registradas em [LIFE_CYCLES_PROPOSAL.md](LIFE_CYCLES_PROPOSAL.md), [CHALLENGE_TEMPORALITY_PROPOSAL.md](CHALLENGE_TEMPORALITY_PROPOSAL.md) e [CHALLENGES_PROPOSAL.md](CHALLENGES_PROPOSAL.md).

## 1. Objetivo

Permitir que o Mapa Numerológico Integral relacione os três Ciclos de Vida e os quatro Desafios a fases da trajetória, sem converter referência aproximada em fronteira matemática nem em previsão.

Há dois regimes distintos:

- Ciclos de Vida. A duração já está aceita na ADR [0021](../decisions/0021-ciclos-de-vida.md). Falta formalizar só a apresentação ao usuário.
- Desafios. A conta já está aceita na ADR [0023](../decisions/0023-desafios.md). A ADR [0024](../decisions/0024-temporalidade-dos-desafios.md) impede escolher um desafio vigente. As faixas publicadas por Decoz continuam contexto documental. Esta proposta pede autorização para mostrá-las como referência interpretativa, sem transição automática.

Pináculos não entram nesta apresentação. A ADR [0022](../decisions/0022-pinaculos.md) e a ADR [0025](../decisions/0025-temporalidade-dos-pinaculos.md) têm outra duração e continuam sem pináculo vigente.

## 2. Estado atual das ADRs

| Documento | Classe | O que vale hoje |
| --- | --- | --- |
| ADR 0021 | Decisão aceita | Três ciclos, redução, tabela de duração, aniversário, 29 de fevereiro e trilha |
| [LIFE_CYCLES_PROPOSAL.md](LIFE_CYCLES_PROPOSAL.md) | Pesquisa concluída, depois aceita na ADR 0021 | A investigação permanece. A regra do produto é a ADR |
| ADR 0023 | Decisão aceita | Quatro números, redução a dígito, zero válido, D3 principal e presente durante toda a vida na descrição da fonte |
| [CHALLENGES_PROPOSAL.md](CHALLENGES_PROPOSAL.md) | Pesquisa concluída na conta; idades deixadas em aberto | A estrutura foi aceita. As idades não foram |
| ADR 0024 | Decisão aceita | O MVP mostra os quatro números e a marca de principal. Não determina desafio vigente. As faixas aproximadas não selecionam período |
| [CHALLENGE_TEMPORALITY_PROPOSAL.md](CHALLENGE_TEMPORALITY_PROPOSAL.md) | Proposta aceita só na apresentação do MVP, formalizada na ADR 0024 | A tabela de faixas é contexto. Não é regra de idade |
| ADR 0022 e ADR 0025 | Decisões aceitas de outro indicador | Marcos `T`, `T + 9` e `T + 18`. Sem pináculo vigente. Não fornecem idade de ciclo nem de desafio |
| ADR 0029 | Decisão aceita, política editorial | Não há texto de pináculo vigente nem de desafio vigente |
| Esta proposta | Proposta, não aceita | Apresentação. Não substitui nenhuma ADR |

Onde a pesquisa e a ADR divergem, vale a ADR. O caso já resolvido dos ciclos é a fórmula `36 − d` e a faixa do livro de 2002: continuam registradas na proposta de P11 e ficam fora da duração aceita.

## 3. Regra temporal dos Ciclos de Vida

A apresentação abaixo repete a ADR 0021. Não cria fórmula.

### 3.1 Números

Três ciclos, nesta ordem: mês, dia e ano de uma data já aceita.

Cada componente reduz até um dígito de 1 a 9, ou até 11, ou até 22. 11 e 22 permanecem nos três ciclos. O 11 do primeiro ciclo não reduz a 2. 33 não permanece: segue para 6. 13, 14, 16 e 19 não são resultado.

Mês: janeiro a setembro permanecem. Outubro segue para 1. Novembro permanece 11. Dezembro segue para 3. Não há mês 22, e o primeiro ciclo não resulta em 22.

Dia: 11 e 22 permanecem. O dia 29 segue para 11.

Ano: a mesma parada. Soma 33 segue para 6, ainda quando o componente do Caminho, pela ADR 0019, permanece 33.

A raiz 2 ou 4 fica registrada e não substitui o número do ciclo.

### 3.2 Duração

A duração é a tabela da ADR 0021. `T` é a idade completa em que o ciclo seguinte começa. A última idade completa do ciclo anterior é `T − 1`. A segunda transição é `T + 27`.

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

A linha do Caminho 11 repete a do 2. A do 22 repete a do 4. A do 33 repete a do 6 e é extrapolação aprovada. O quadro de Decoz não publica a linha 33. A apresentação deve poder dizer isso quando o Caminho for 33. `36 − d` não é a regra. No Caminho 1, 35 não substitui 26.

O Caminho que escolhe a linha é o resultado da ADR 0019. A raiz desse Caminho não o substitui. Só explica por que 11, 22 e 33 repetem 2, 4 e 6.

### 3.3 Três idades que a apresentação não pode fundir

- Idade de referência da transição: `T`, ou `T + 27`. É a idade completa em que o ciclo seguinte começa.
- Última idade completa do ciclo que se encerra: `T − 1`, ou `T + 26`.
- Primeiro dia do ciclo seguinte: o aniversário em que a idade completa passa a ser a idade de referência. Nesse dia o ciclo novo já corresponde à idade. Na véspera, a idade completa ainda é a anterior e o ciclo ainda é o anterior.

O primeiro ciclo vai do nascimento até a véspera do aniversário de idade `T`. O segundo começa nesse aniversário e vai até a véspera do aniversário de idade `T + 27`. O terceiro começa nesse segundo aniversário e não tem idade final.

O aniversário como fronteira é convenção de implementação aprovada. O quadro de Decoz nomeia a idade e não nomeia o dia. A apresentação não atribui o aniversário a Decoz como frase publicada. 1.º de janeiro não é a fronteira.

### 3.4 29 de fevereiro

Se o nascimento é 29 de fevereiro e o ano da idade de transição é bissexto, o aniversário é 29 de fevereiro.

Se esse ano não é bissexto, o ciclo novo começa em 1.º de março. Em 28 de fevereiro a idade completa ainda é a anterior e o ciclo ainda é o anterior. A mesma regra vale para a segunda transição. É convenção aprovada. As fontes consultadas não definem o caso. `1900-02-29` não é data aceita.

### 3.5 Trilha

A trilha já pedida pela ADR 0021 permanece: data, reduções, três números, mestre preservado, raiz sem substituir o número, tabela e linha, `T` e `T + 27`, e a data de calendário de cada fronteira. Para uma data de consulta, a trilha já pode guardar a idade completa e qual ciclo essa idade seleciona. Data anterior ao nascimento não seleciona ciclo. Data incompleta ou inválida não produz ciclo.

### 3.6 O que a apresentação ao usuário mostra

Para cada ciclo: o nome, o número e o intervalo. Uma frase curta diz que as faixas são as referências da metodologia adotada, a tabela da ADR 0021.

O mapa estático mostra os três ciclos. Não usa a expressão «ciclo vigente» quando não há data de consulta. A ADR 0021 usa essa expressão na trilha de uma data consultada. Esta proposta não revoga essa trilha e não cria um verbete de ciclo vigente. Se no futuro uma data de consulta for mostrada, o rótulo de interface recomendado é «ciclo correspondente à idade completa na data consultada».

A apresentação não prevê acontecimento, casamento, carreira nem ruptura na idade da transição.

## 4. Pesquisa temporal dos Desafios

A fonte desta seção é o registro de 07/12/2026 em [CHALLENGE_TEMPORALITY_PROPOSAL.md](CHALLENGE_TEMPORALITY_PROPOSAL.md), com o complemento de [CHALLENGES_PROPOSAL.md](CHALLENGES_PROPOSAL.md). O resumo pedido na tarefa foi conferido nesse registro. Não é fonte independente.

| Peça | Classe no registro | Primeiro | Segundo | Principal | Quarto |
| --- | --- | --- | --- | --- | --- |
| Página atual *The Challenges* | Primária | Do nascimento até cerca de 30 a 35 | Até cerca de 35 a 55/60 | Toda a vida | Mais sentido a partir de cerca de 55/60 |
| Página atual de cálculo próprio | Primária | Do nascimento até cerca de 30 a 35 | Até cerca de 55/60 | Toda a vida | A partir de cerca de 55/60 |
| Amostra atual do aplicativo, nascimento 12/10/1981 | Primária, texto de um relatório | Até cerca de 30 a 35 | Dos cerca de 30 até os 55 | Toda a vida | A partir de cerca de 60 |
| Relatório Decoz de 1985/2003 | Primária, material histórico | Até cerca de 30 a 35 | Até cerca de 35 a 40 | Do nascimento até a morte | A partir de cerca de 45 |

A página de desafios diz que as durações não são fechadas, que os períodos são mais fluidos que os dos ciclos, que se sobrepõem por vários anos e que podem ser bem mais curtos ou mais longos. A página de cálculo próprio repete a fluidez e fala em sobreposição de muitos anos. O relatório de 2003 diz que os períodos são fluidos e que os quatro estão presentes desde o nascimento. Nenhuma dessas peças nomeia aniversário, 1.º de janeiro, 29 de fevereiro, hora ou fuso.

As idades do relatório de 2003 não saem do Caminho de Vida. São faixas gerais do modelo. No mesmo relatório, o pináculo traz uma idade própria.

Machado, na transcrição da 6.ª edição de 2014, descreve três desafios com idades fixas: até 28, dos 29 aos 56, e o terceiro por toda a vida. O exemplar impresso não foi cotejado. A página institucional da ABRAN consultada não publica essa subtração nem essas idades. A ADR 0024 já exclui essas faixas da temporalidade exibida. Esta proposta não as importa.

### 4.1 Respostas às oito questões

1. O primeiro desafio pode ser mostrado como faixa aproximada do nascimento até cerca de 30 a 35 anos. As quatro peças concordam nesse limite aproximado. As duas páginas atuais dizem que o período parte do nascimento. A fluidez permanece: a página diz que o período pode ser bem mais curto ou mais longo. Não é data de término.
2. O segundo desafio não pode receber uma faixa única sem escolher uma versão. Os limites registrados são cerca de 35 a 55/60, até cerca de 55/60, dos cerca de 30 até os 55, e até cerca de 35 a 40. Fechar um intervalo escolheria uma frase. A ADR 0024 deixou essa escolha fora da decisão.
3. O desafio principal deve ser mostrado como presente durante toda a vida. As quatro peças o dizem. A ADR 0023 e a ADR 0024 já registram essa descrição e a marca de principal. Mostrar a frase não transforma D3 no desafio de uma idade.
4. O quarto pode ser associado, nas páginas atuais, a uma fase de mais sentido aproximadamente a partir de 55 a 60 anos. A amostra do aplicativo diz cerca de 60. O relatório de 1985/2003 diz cerca de 45. Nenhuma peça diz que o quarto começa num aniversário. A formulação fiel é de maior sentido aproximado, não de início exato. A divergência de 45 impede tratar 55 como fato único.
5. As faixas podem se sobrepor. A pesquisa registra sobreposição de vários anos, e de muitos anos na página de cálculo próprio.
6. A presença dos quatro desde o nascimento, frase do relatório de 2003, convive com períodos de maior sentido. O número existe no mapa independentemente da idade. A fase de maior sentido é leitura da fonte, não o intervalo em que o número passa a existir.
7. «Período de maior expressão» é mais fiel do que «desafio vigente». As fontes falam em períodos fluidos, sobrepostos e, no quarto, em «mais sentido». Nenhuma nomeia um único desafio em vigor. «Maior expressão» é redação editorial desta proposta para «mais sentido» e para a fase aproximada. Não é citação. «Desafio vigente» contradiz a sobreposição e a ADR 0024.
8. Dá para mostrar as referências sem eleger um desafio dominante em cada idade. Os quatro aparecem juntos. Nenhum é ocultado por causa da idade.

### 4.2 Sequência que esta proposta recusa

Não se adota:

- o primeiro termina aos 30;
- o segundo começa aos 30;
- o segundo termina aos 55;
- o quarto começa aos 55.

Essa sequência não está nas fontes. Ela apaga a sobreposição e a fluidez registradas.

Também não entram idades dos Ciclos de Vida, idades dos Pináculos, idades de Machado, idades de outra escola, aniversário e 1.º de janeiro. As fontes de Desafios consultadas no registro não estabelecem essas fronteiras.

## 5. Divergências documentais

| Ponto | O que as peças de Decoz fazem | Efeito nesta proposta |
| --- | --- | --- |
| Primeiro desafio | As quatro ficam em cerca de 30 a 35, a partir do nascimento nas páginas atuais | Faixa aproximada de maior expressão, com a ressalva de fluidez |
| Segundo desafio | 35 a 55/60, até 55/60, 30 a 55, ou até 35 a 40 | Sem faixa fechada |
| Principal | Toda a vida, ou do nascimento até a morte | Frase já aceita. Sem seleção por idade |
| Quarto | Páginas atuais: a partir de cerca de 55/60, ou mais sentido a partir daí. Aplicativo: cerca de 60. Relatório antigo: cerca de 45 | Sem data de início. A divergência fica visível |
| Sobreposição | Vários anos, ou muitos anos | A apresentação mostra os quatro ao mesmo tempo |
| Quatro desde o nascimento | Relatório de 2003 | Compatível com fase de maior sentido. Não é calendário |
| Fronteira de calendário | Nenhuma peça a nomeia | Não há aniversário, 1.º de janeiro, 29 de fevereiro, hora nem fuso |
| Machado | Três desafios, 28 e 56 | Fora da exibição, como a ADR 0024 já decidiu |
| Ciclos e pináculos | Outras durações, outras ADRs | Não preenchem o silêncio dos Desafios |

No Caminho 7, a primeira transição dos ciclos é 29 e o marco `T` dos pináculos também é 29, por outra fórmula. No Caminho 1, o ciclo usa 26 e o pináculo usa 35. A coincidência de um caminho não autoriza copiar a idade de um indicador para o outro.

## 6. Separação entre cálculo, referência e interpretação

### Cálculo

- O número de cada ciclo e de cada desafio.
- Nos ciclos, `T`, `T + 27`, a última idade completa do ciclo anterior e as duas datas de fronteira, quando a data foi aceita.
- Nos desafios, nenhum início, nenhum fim e nenhuma data de fronteira. A trilha da especificação já recusa esses campos.

### Referência temporal interpretativa

- Nos desafios, as faixas aproximadas do registro de Decoz.
- A sobreposição.
- A ausência de transição exata.
- A divergência do segundo e do quarto.

Essas referências são texto geral. Não variam com o Caminho de Vida. Não entram na trilha como resultado da conta.

### Interpretação

- O significado do número e uma reflexão possível.
- Sem previsão de acontecimento numa idade.
- Sem afirmar que a pessoa viverá um fato porque atingiu a idade de referência.

A idade aproximada de maior sentido de um desafio não é o período em que o número existe no mapa. Os quatro números existem para a data aceita. D3 é descrito como presente a vida toda. D1, D2 e D4 não passam a existir numa idade.

## 7. Alternativas de apresentação

### 7.1 Ciclos de Vida

Uma alternativa só, porque a regra já está aceita.

Mostrar os três ciclos com número, idade de referência, última idade completa quando o ciclo tem fim, e o dia da fronteira como convenção da metodologia. O terceiro não tem término. Não marcar um ciclo vigente sem data de consulta.

### 7.2 Desafios — primeiro

| Alternativa | Texto | Limite |
| --- | --- | --- |
| A, recomendada | Maior expressão aproximada do nascimento até cerca de 30 a 35 anos. O período pode ser mais curto ou mais longo e pode coincidir com outros desafios | Não vira data de término |
| B | Omitir o número e dizer só que a fase inicial é aproximada | Mais pobre do que a concordância das quatro peças |
| C | Termina aos 30, ou aos 35 | Transforma «cerca de» em fronteira. Recusada |

### 7.3 Desafios — segundo

| Alternativa | Texto | Limite |
| --- | --- | --- |
| A, recomendada | As publicações situam uma fase de maior expressão na vida adulta intermediária. Os limites divergem e não formam uma faixa única. O mapa não marca início nem fim | Não escolhe 30, 35, 40, 55 nem 60 |
| B | Imprimir o envelope «entre cerca de 30 e cerca de 60» | Pode ser lido como o intervalo fechado que a seção 4.2 recusa |
| C | Adotar uma página, por exemplo 35 a 55/60 | Escolhe a frase que a ADR 0024 deixou aberta |

A recomendação é a alternativa A.

### 7.4 Desafios — principal

Mostrar «presente durante toda a vida». Não mostrar «desafio da idade» nem «desafio vigente». Essa frase já está na decisão aceita. A novidade pedida é só torná-la visível no mapa.

### 7.5 Desafios — quarto

| Alternativa | Texto | Limite |
| --- | --- | --- |
| A | Omitir idade. Dizer que as fontes situam mais sentido numa fase tardia e que os números publicados divergem | Não orienta o leitor |
| B, recomendada | As páginas atuais situam mais sentido aproximadamente a partir dos 55 a 60 anos. Isso não é idade de início. Um relatório de 1985/2003 situa cerca de 45 anos. A amostra de aplicativo citada no registro situa cerca de 60 | Usa a convergência das páginas atuais e não esconde a divergência |
| C | Começa aos 55, ou aos 60, ou aos 45 | Escolhe uma fronteira. Recusada |

A recomendação é a alternativa B. Ela é a mais conservadora que ainda informa, porque não fecha o início e não apaga o 45.

## 8. Recomendação

### Ciclos

Apresentar os três ciclos pela ADR 0021, com a distinção entre idade de referência e última idade completa, com a fronteira no aniversário e com a regra de 1.º de março quando o aniversário de 29 de fevereiro não existe. Não usar «ciclo vigente» no mapa sem data de consulta.

Isso complementa a documentação de apresentação. Não altera a ADR 0021.

### Desafios

Manter a ADR 0024 até aprovação humana desta apresentação: quatro números, D3 principal, sem desafio vigente e sem transição automática.

Se a apresentação for aprovada, mostrar:

- primeiro: maior expressão aproximada do nascimento até cerca de 30 a 35 anos, com fluidez e sobreposição;
- segundo: fase intermediária sem faixa única e sem início nem fim marcados;
- principal: presente durante toda a vida;
- quarto: mais sentido, nas páginas atuais, aproximadamente a partir dos 55 a 60 anos, sem data de início, com a divergência de cerca de 45 e de cerca de 60 registrada na própria nota;
- os quatro juntos, sem desafio dominante;
- uma nota de que os números existem no mapa por toda a data aceita e de que a idade aproximada não é previsão.

Essa exibição precisa de decisão complementar. A ADR 0024 guarda as faixas como contexto e diz que elas não selecionam período individual. Passá-las ao mapa, mesmo como nota, é decisão nova. Não é reabertura da conta da ADR 0023 nem licença para calcular um vigente.

## 9. Exemplo visual

O perfil abaixo é fictício. Ilustra a regra já aceita dos ciclos e a apresentação recomendada dos desafios. Não é saída do motor. Não é resultado do produto. `METHODOLOGY_STATUS` continua `pending`.

Data ilustrativa: 22/11/1972, guardada como `1972-11-22`.

Conta ilustrativa, não executada pelo produto:

- Ciclos: mês 11 permanece 11; dia 22 permanece 22; ano 1972 reduz a 1. Números 11, 22 e 1.
- Caminho de Vida, só para escolher a linha da tabela: 11 + 22 + 1 = 34, depois 7. Linha do Caminho 7: `T = 29`, `T + 27 = 56`.
- Desafios: mês 11 reduz a 2, dia 22 reduz a 4, ano reduz a 1. D1 = 2, D2 = 3, D3 = 1, D4 = 1. O 11 e o 22 do ciclo não entram na subtração.

O marco do primeiro Pináculo desse Caminho 7 também seria 29, por `36 − 7`. É outro indicador. Não aparece no quadro abaixo.

### Ciclos de Vida

As faixas seguem a tabela adotada pelo projeto. A idade de referência é a idade completa em que o ciclo seguinte começa. A última idade completa do ciclo anterior é um ano menor. No aniversário, o ciclo seguinte já corresponde à idade nova. Na véspera, ainda corresponde o anterior.

| Ciclo | Número | Intervalo |
| --- | --- | --- |
| Primeiro | 11 | Do nascimento até 21/11/2001, véspera do aniversário de 29 anos. Última idade completa: 28. Idade de referência da passagem: 29 |
| Segundo | 22 | De 22/11/2001, aniversário de 29 anos, até 21/11/2028, véspera do aniversário de 56 anos. Idades completas: 29 a 55. Idade de referência da passagem: 56 |
| Terceiro | 1 | De 22/11/2028 em diante, a partir da idade completa 56. Sem término |

Nenhum dos três está marcado como ciclo vigente. Não há data de consulta neste exemplo.

### Desafios

Nota: os quatro números fazem parte do mapa. As idades abaixo são referências aproximadas de maior sentido, comuns aos textos consultados, e não são calculadas a partir desta data. Os períodos se sobrepõem. Não há dia exato de troca. Nenhum desafio é o desafio dominante de uma idade. A idade não anuncia um acontecimento.

| Desafio | Número | Referência |
| --- | --- | --- |
| Primeiro | 2 | Maior expressão aproximada do nascimento até cerca de 30 a 35 anos. Pode durar menos ou mais e pode coincidir com os outros |
| Segundo | 3 | Fase de maior expressão na vida adulta intermediária. As fontes não fecham o intervalo. Sem início e sem fim marcados |
| Principal | 1 | Presente durante toda a vida |
| Quarto | 1 | Nas páginas atuais, mais sentido aproximadamente a partir dos 55 a 60 anos. Não é uma idade de início. Outra peça do mesmo autor situa cerca de 45 anos; a amostra de aplicativo citada no registro situa cerca de 60 |

### 29 de fevereiro, só como convenção já aceita

O caso `2000-02-29` já está em [LIFE_CYCLES_PROPOSAL.md](LIFE_CYCLES_PROPOSAL.md): ciclos 2, 11 e 2, Caminho 6, `T = 30`. O aniversário de 30 anos cairia em `2030-02-29`, data que não existe. Pela ADR 0021, o segundo ciclo começa em `2030-03-01`. Em `2030-02-28` a idade completa ainda é 29 e o ciclo ainda é o primeiro. A segunda passagem, idade 57, repete a mesma convenção em `2057-03-01`. Isso não é regra de Desafio nem de Pináculo. Também não é saída do motor.

## 10. Impacto metodológico e técnico

| Pergunta | Resposta |
| --- | --- |
| A ADR 0021 precisa ser alterada? | Não. A apresentação complementa a documentação. A tabela, a ordem mês-dia-ano, a redução, o aniversário, 29 de fevereiro e a trilha permanecem |
| A ADR 0024 precisa ser reaberta? | Não para revogar a proibição do desafio vigente. Sim, no sentido de uma decisão complementar, se as faixas aproximadas forem exibidas. Enquanto isso, a ADR 0024 continua: sem faixa na temporalidade exibida |
| A ADR 0023 permanece intacta? | Sim. Números, redução, zero e a marca de principal não mudam |
| Há impacto em `METHODOLOGY_SPEC.md`? | Só depois de aprovação. P11 já descreve a duração. P13 e P17 teriam um parágrafo de apresentação dos desafios, se a decisão complementar for aceita. Este arquivo não edita a especificação |
| Há impacto na trilha de cálculo? | Nos ciclos, não. Os campos já estão na ADR 0021. Nos desafios, a trilha continua sem idade de início, idade de término e dia de fronteira. A nota interpretativa não é etapa de cálculo |
| Há impacto na seleção temporal? | O mapa não seleciona desafio por idade. Não seleciona ciclo vigente sem data de consulta. A trilha dos ciclos, se houver data de consulta, continua podendo registrar o ciclo correspondente à idade completa |
| Há novo estado ou campo no modelo? | Não. As faixas dos desafios são texto editorial fixo, igual para qualquer data aceita. Guardá-las como idade calculada da pessoa criaria um campo que a ADR 0024 não autoriza |

### Texto sugerido de decisão complementar

O bloco seguinte não é ADR. Não está em `docs/decisions/`. Não está aceito.

Título possível: apresentação interpretativa das faixas dos Desafios.

Conteúdo mínimo, se for aprovado:

- A ADR 0023 e a ADR 0024 permanecem.
- O produto continua sem determinar e sem exibir um desafio vigente.
- Não há transição automática, aniversário, ano civil, 29 de fevereiro, hora nem fuso para os Desafios.
- O mapa pode mostrar, como nota geral e não como resultado: a faixa aproximada do primeiro, a ausência de faixa única no segundo, a presença do principal durante toda a vida, e o mais sentido aproximado do quarto a partir de cerca de 55 a 60 anos, com a divergência de cerca de 45 e de cerca de 60 na mesma nota.
- A nota declara sobreposição e fluidez.
- Machado, ciclos e pináculos não fornecem essas idades.
- A trilha de cálculo não ganha idade de desafio.

Se essa decisão complementar for recusada, o MVP permanece como a ADR 0024: quatro números, D3 principal, nenhuma idade.

A apresentação dos ciclos não precisa desse instrumento. Ela já cabe na ADR 0021. Um parágrafo de interface pode ser aprovado sem substituir a ADR.

## 11. Checklist de decisões para aprovação humana

1. Aprovar a apresentação dos três Ciclos de Vida como está na seção 3, sem alterar a ADR 0021.
2. Aprovar o rótulo «ciclo correspondente à idade completa na data consultada» para o dia em que houver data de consulta, e a ausência de «ciclo vigente» quando essa data não existir.
3. Decidir se as faixas aproximadas dos Desafios podem aparecer no mapa.
4. Se puderem, aprovar a alternativa A do primeiro, a alternativa A do segundo, a frase de toda a vida do principal e a alternativa B do quarto.
5. Confirmar que essa exibição não escolhe desafio dominante e não cria transição.
6. Confirmar que a ADR 0024 só será complementada por decisão própria, e que até lá as faixas continuam fora da temporalidade exibida.
7. Confirmar que não há campo novo de idade de desafio na trilha nem no modelo.
8. Confirmar que Pináculos, Machado e outras escolas permanecem fora desta apresentação.

Nenhum item acima está aprovado por este arquivo.

## 12. Fontes e limitações

- ADR [0021](../decisions/0021-ciclos-de-vida.md), aceita em 2026-12-07. Regra dos ciclos.
- [LIFE_CYCLES_PROPOSAL.md](LIFE_CYCLES_PROPOSAL.md). Pesquisa e divergências. A regra vigente é a ADR.
- ADR [0023](../decisions/0023-desafios.md) e [CHALLENGES_PROPOSAL.md](CHALLENGES_PROPOSAL.md). Conta dos desafios. Idades deixadas em aberto.
- ADR [0024](../decisions/0024-temporalidade-dos-desafios.md) e [CHALLENGE_TEMPORALITY_PROPOSAL.md](CHALLENGE_TEMPORALITY_PROPOSAL.md). Apresentação aceita do MVP e tabela de faixas como contexto.
- ADR [0022](../decisions/0022-pinaculos.md) e ADR [0025](../decisions/0025-temporalidade-dos-pinaculos.md). Lidas para não misturar indicadores.
- ADR [0029](../decisions/0029-politica-editorial.md). Sem texto de pináculo vigente nem de desafio vigente.
- `METHODOLOGY_SPEC.md`, seções P11, P12, P13 e P17. Estado documental. Não foi editada.
- [REMAINING_ENTRIES_INVENTORY.md](REMAINING_ENTRIES_INVENTORY.md). Conferido. Não foi alterado. O inventário já separa ciclo selecionado por idade, na trilha, de verbete de ciclo vigente, e já recusa desafio vigente.

Limitações:

- As faixas dos desafios são o registro interno de 07/12/2026. Esta tarefa não releu as páginas.
- O registro traduz as páginas. Não reproduz, neste repositório, o parágrafo inglês integral de cada faixa.
- «Maior expressão» não é citação. O registro diz «mais sentido» para o quarto na página de desafios.
- A amostra do aplicativo é o texto de um relatório para o nascimento 12/10/1981. Não é uma segunda metodologia.
- O relatório de 1985/2003 é material histórico. As idades dele não são a regra aceita.
- A linha de duração do Caminho 33 é extrapolação aprovada. Não é célula de Decoz.
- O aniversário dos ciclos e o 1.º de março não são frases de Decoz.
- O exemplar impresso de Machado não foi cotejado.
- Nada desta proposta foi implementado. Nada foi aprovado.
