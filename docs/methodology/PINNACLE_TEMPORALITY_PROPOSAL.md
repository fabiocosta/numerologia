# Proposta — temporalidade dos pináculos

Versão: 0.1

Status: **aprovada em 07/12/2026**. O usuário aprovou a versão 0.1 explicitamente. A formalização é a ADR [0025](../decisions/0025-temporalidade-dos-pinaculos.md). O texto abaixo permanece o histórico dessa aprovação. Não altera a ADR [0022](../decisions/0022-pinaculos.md). O motor permanece `pending`.

Referência metodológica principal: Hans Decoz.

Referências comparativas: livro de Decoz e Tom Monte (2002); Roberto Machado/ABRAN (2014).

Escopo: MVP do Mapa Numerológico Integral.

## 1. Objetivo

Definir como o MVP apresentará a temporalidade dos quatro Pináculos, considerando as regras matemáticas e as durações já aprovadas na ADR 0022 e as limitações identificadas na investigação documental P17.

Esta proposta não altera fórmulas, resultados ou durações previamente aprovados.

Seu objetivo é estabelecer uma política conservadora de apresentação, evitando atribuir precisão temporal que as fontes consultadas não sustentam de maneira inequívoca.

## 2. Decisões metodológicas anteriores preservadas

A ADR 0022 permanece integralmente preservada.

As regras aprovadas são:

- Primeiro Pináculo: término no marco `T = 36 − d`.
- Segundo Pináculo: duração de nove anos.
- Terceiro Pináculo: duração de nove anos.
- Quarto Pináculo: período restante da vida.
- Marcos temporais de referência: `T`, `T + 9` e `T + 18`.
- O valor `d` corresponde ao Caminho de Vida reduzido a um dígito, utilizando a raiz dos números mestres exclusivamente nessa subtração.

Esta proposta não reabre essas decisões.

## 3. Política proposta para o MVP

O MVP apresentará os quatro Pináculos e suas respectivas idades de referência, mas não determinará automaticamente qual Pináculo está vigente em uma data específica.

O sistema deverá:

1. Calcular e apresentar os quatro resultados conforme a metodologia aprovada.
2. Apresentar os marcos de idade `T`, `T + 9` e `T + 18`.
3. Informar a sequência temporal dos Pináculos.
4. Identificar o primeiro, segundo, terceiro e quarto Pináculos.
5. Não atribuir automaticamente um estado de vigência a qualquer um deles.
6. Não apresentar mensagens como «Pináculo atual», «Pináculo vigente» ou equivalentes.
7. Não utilizar a data atual para selecionar automaticamente um Pináculo.
8. Não criar transições automáticas com base no aniversário ou no ano civil.

## 4. Tratamento das fronteiras temporais

Como as fontes não definem inequivocamente o dia exato de transição, a posse do dia da fronteira ou o tratamento de determinadas situações de calendário, o MVP não deverá resolver essas questões por convenção silenciosa.

Permanecem sem determinação operacional:

- Se o término ocorre no aniversário ou em outra data.
- Se o dia correspondente à idade `T` pertence ao Pináculo anterior ou ao seguinte.
- Se os períodos de nove anos devem ser interpretados como intervalos exatos de aniversário a aniversário.
- Como tratar nascimentos em 29 de fevereiro.
- Se hora de nascimento e fuso horário participam de alguma transição.
- Se a relação com os Anos Pessoais 9 e 1 deve ter alguma aplicação operacional.

Nenhuma dessas lacunas deverá ser preenchida importando regras de Ciclos de Vida, Ano Pessoal ou metodologias comparativas.

## 5. Apresentação ao usuário

A interface deverá utilizar linguagem que diferencie marcos de idade de períodos efetivamente vigentes.

Exemplo ilustrativo, com os números publicados de `1984-05-11`. As idades continuam simbolizadas. Não são um dia de calendário:

Primeiro Pináculo — número 7

- Marco de término: idade de referência `T`.

Segundo Pináculo — número 33

- Marco de término: idade de referência `T + 9`.

Terceiro Pináculo — número 4

- Marco de término: idade de referência `T + 18`.

Quarto Pináculo — número 9

- Período restante da vida.

Texto explicativo sugerido:

«Os Pináculos representam quatro etapas simbólicas do desenvolvimento pessoal. As idades apresentadas indicam os marcos temporais calculados pela metodologia adotada. Como as fontes de referência não estabelecem uma regra inequívoca para o dia exato de transição, este mapa não identifica automaticamente qual Pináculo está vigente em uma data específica.»

A redação definitiva poderá ser refinada durante a etapa de conteúdo e interpretação, sem alterar a política metodológica.

## 6. Fontes e justificativa

A investigação P17 identificou:

- A página atual de Pináculos de Decoz utiliza o aniversário como referência para o término do primeiro Pináculo.
- Outras páginas de Decoz apresentam a idade de término sem definir explicitamente o dia de calendário.
- O relatório de 2003 apresenta exemplos de idades atribuídas aos períodos, mas não estabelece uma regra completa de fronteira.
- O livro de 2002 apresenta marcos temporais e relação com Anos Pessoais, mas não resolve todas as questões de calendário.
- Machado/ABRAN utiliza uma organização comparativa própria, que não será importada para o cálculo Decoz.

A ausência de uma regra inequívoca justifica a decisão conservadora de não determinar automaticamente o Pináculo vigente.

## 7. Consequências para o produto

Benefícios:

- Evita apresentar precisão temporal não comprovada.
- Preserva a metodologia Decoz sem misturar escolas.
- Mantém os resultados e marcos de idade úteis ao usuário.
- Reduz a necessidade de convenções artificiais sobre calendário.
- Permite revisão futura sem reconstruir a estrutura matemática dos Pináculos.

Limitações:

- O usuário não verá uma indicação automática do Pináculo vigente.
- Não haverá transição automática baseada na data de nascimento.
- A interface deverá explicar a diferença entre idade de referência e vigência temporal.

Consequências técnicas:

- Não implementar função de seleção de Pináculo vigente.
- Não implementar comparação entre data atual e fronteiras temporais para determinar vigência.
- Não implementar regras especiais para 29 de fevereiro, hora ou fuso.
- Preservar os cálculos e dados já definidos na ADR 0022.
- Manter a implementação bloqueada até a aprovação metodológica global.

## 8. Possibilidade de revisão futura

A política poderá ser reavaliada caso sejam encontradas fontes primárias adicionais ou caso exista uma justificativa metodológica e de produto para estabelecer uma convenção operacional própria.

Qualquer alteração deverá:

1. Ser documentada.
2. Diferenciar claramente regra de fonte e convenção do produto.
3. Passar por análise de impacto.
4. Receber aprovação humana explícita.
5. Ser formalizada em ADR própria antes de implementação.

## 9. Decisão solicitada

Aprovada em 07/12/2026 e formalizada na ADR [0025](../decisions/0025-temporalidade-dos-pinaculos.md). Os pontos aprovados são:

1. O MVP apresentará os quatro Pináculos e seus marcos de idade.
2. O MVP não determinará automaticamente qual Pináculo está vigente.
3. Não haverá transição automática por aniversário ou ano civil.
4. Não serão criadas regras artificiais para 29 de fevereiro, hora ou fuso.
5. A relação com os Anos Pessoais 9 e 1 permanecerá apenas como informação contextual, sem governar a transição.
6. A fórmula e as durações da ADR 0022 permanecerão inalteradas.
7. Uma eventual revisão futura exigirá nova investigação e aprovação.
