# Proposta — desafios

Status: **aceita em 07/12/2026 na estrutura matemática**. O usuário aprovou essa conta explicitamente. A formalização é a ADR [0023](../decisions/0023-desafios.md). A regra operacional está em [METHODOLOGY_SPEC.md](../METHODOLOGY_SPEC.md). Os exemplos estão em [TEST_CASES.md](TEST_CASES.md). O motor permanece `pending`. Nenhum cálculo foi implementado. O status geral da metodologia não muda com este arquivo.

As idades, as fronteiras e o desafio vigente não foram aprovados. Continuam em P17. Os significados abaixo são referência da fonte. O texto do produto continua em P18.

## 1. Hierarquia

1. Hans Decoz, página atual *The Challenges*, [worldnumerology.com/numerology-challenges](https://www.worldnumerology.com/numerology-challenges/). Referência principal da estrutura, da redução e do zero.
2. Hans Decoz, página atual *How to Do Your Own Numerology Reading*, [worldnumerology.com/do-your-own-reading](https://www.worldnumerology.com/do-your-own-reading/). A mesma conta. A frase de duração do segundo desafio não coincide com a da página anterior.
3. Hans Decoz, página atual de procedimentos matemáticos, [worldnumerology.com/numerology-software/decoz-software-7-calculations](https://www.worldnumerology.com/numerology-software/decoz-software-7-calculations.html). Exemplo publicado com zero.
4. Relatório Decoz de Jonathan Livingston Seagull, nascimento em 7 de julho de 1991, copyright 1985 e 2003. Exemplo publicado dos quatro números. As idades impressas são material antigo, não regra aprovada.
5. Roberto Machado, *Numerologia Pitagórica*, 6.ª edição, 2014, pela transcrição consultada. Comparação. O exemplar impresso não foi cotejado nesta formalização. A página institucional da ABRAN consultada não publica a subtração.
6. Outras escolas. Fontes complementares. Não entram na conta.

A data válida continua a da ADR [0018](../decisions/0018-data-de-nascimento.md). O Caminho da ADR [0019](../decisions/0019-caminho-de-vida.md) e os Pináculos da ADR [0022](../decisions/0022-pinaculos.md) não mudam. Os Ciclos de Vida, ADR [0021](../decisions/0021-ciclos-de-vida.md), não fornecem número nem fronteira dos Desafios.

## 2. Itens aprovados em 07/12/2026

1. Quatro Desafios: D1 = |mês − dia|, D2 = |dia − ano|, D3 = |D1 − D2|, D4 = |mês − ano|. D3 é o principal.
2. Mês, dia e ano reduzidos a um dígito antes das subtrações. 11 → 2, 22 → 4 e 33 → 6, só neste indicador.
3. Diferença absoluta. Não há resultado negativo.
4. Zero é resultado válido e não é `empty`.
5. Com essa redução, os resultados possíveis são 0 a 8.
6. A fonte descreve o terceiro como presente durante toda a vida.
7. Os significados de 0 a 8 podem ser citados como referência documental de Decoz. A redação do produto fica em P18.
8. Machado permanece comparação. Não entra no cálculo do MVP e não há seletor.

## 3. Comparação que fica de fora

Na transcrição de Machado há três desafios. O primeiro é a diferença entre dia e mês, do nascimento aos 28 anos. O segundo é a diferença entre mês e ano, dos 29 aos 56. O maior é a diferença desses dois, por toda a vida. Não existe o quarto par de Decoz. O `|dia − ano|` de Decoz não é um desafio nessa conta.

Em `1987-01-22`, a conta aprovada dá 3, 3, 0 e 6. A leitura comparativa de um dígito dá 3, 6 e 3. O principal muda de 0 para 3. As duas escolas não se misturam.

O zero de Decoz, na página atual, carrega traços do 9 e é descrito como obstáculo menos concentrado. O zero da transcrição de Machado desafia os nove números ao mesmo tempo e pede a prática das ausências. Essa interpretação não entra no MVP.

## 4. Referência documental dos significados

A página atual de Decoz publica, em resumo de fonte e sem redação de produto:

- 0: menos exigente; traços do 9; não há um único obstáculo constante; fidelidade aos ideais e serviço amplo.
- 1: independência e vontade própria.
- 2: sensibilidade, inibição e empatia.
- 3: autocrítica e individuação.
- 4: desordem, obra inacabada e necessidade de persistência.
- 5: dispersão, ou medo de mudança quando há poucos 5 no mapa.
- 6: ideal rígido e serviço que precisa de equilíbrio.
- 7: ceticismo e busca de uma filosofia própria.
- 8: dinheiro e poder como prova.

P18 decide se algum desses textos entra no catálogo, e com qual redação.

## 5. Exemplos

A forma interna da data é `YYYY-MM-DD`. 22/01/1987 é `1987-01-22`.

| Caso | Data | Mês | Dia | Ano | D1 | D2 | D3 | D4 | Origem |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| TC-CHAL-1987 | `1987-01-22` | 1 | 4 | 7 | 3 | 3 | 0 | 6 | Aplicação. O dia 22 entra como 4. O Caminho continua 3 |
| TC-CHAL-1962 | `1962-07-03` | 7 | 3 | 9 | 4 | 6 | 2 | 2 | Publicada na página atual. Exemplo 7/3/1962 |
| TC-CHAL-1936 | `1936-10-12` | 1 | 3 | 1 | 2 | 2 | 0 | 0 | Publicada na página de procedimentos. Zero é resultado |
| TC-CHAL-1991 | `1991-07-07` | 7 | 7 | 2 | 0 | 5 | 5 | 5 | Números publicados no relatório de 2003. As idades desse relatório não são a regra |
| TC-CHAL-1984 | `1984-05-11` | 5 | 2 | 4 | 3 | 2 | 1 | 1 | Aplicação. Dia 11 → 2 e ano 22 → 4 |

`1987-01-22`: dia 22 → 4, mês 1, ano 25 → 7. D1 = |1 − 4| = 3. D2 = |4 − 7| = 3. D3 = |3 − 3| = 0. D4 = |1 − 7| = 6. Conservar o 22 na subtração produziria outra conta e não é o resultado.

`1984-05-11`: dia 11 → 2, mês 5, ano 22 → 4. D1 = 3. D2 = 2. D3 = 1. D4 = 1.

## 6. Pendências que a aprovação manteve abertas

- Idade exata de início e de término.
- Aniversário ou ano civil como fronteira.
- Nascimento em 29 de fevereiro.
- Horário de nascimento.
- Fuso horário.
- Desafio vigente por idade.
- Qual frase de Decoz fecha o segundo desafio. A página de desafios diz «até cerca de 35 a 55/60». A página de cálculo próprio diz «até cerca de 55/60». O relatório de 2003 diz «até cerca de 35 a 40» para o segundo e «cerca de 45» para o início do quarto.

Nenhum desses pontos é resolvido com a fronteira dos Ciclos de Vida nem com as idades dos Pináculos.

## 7. Fora desta proposta

- Implementar cálculo ou mudar `METHODOLOGY_STATUS`.
- Liberar `assertMethodologyApproved()`.
- Alterar P11 ou P12.
- P14, P15, P16, P17, P18 e P20. P17 continua com as idades e o vigente. P18 continua com o texto do produto.
