# Proposta — pináculos

Status: **aceita em 07/12/2026, versão 0.2**. O usuário aprovou essa versão explicitamente e na íntegra. A formalização é a ADR [0022](../decisions/0022-pinaculos.md). A regra operacional está em [METHODOLOGY_SPEC.md](../METHODOLOGY_SPEC.md). Os exemplos estão em [TEST_CASES.md](TEST_CASES.md). O motor permanece `pending`. Nenhum cálculo foi implementado. O status geral da metodologia não muda com este arquivo.

Não havia arquivo de proposta P12 no repositório. Este texto registra a versão 0.2 aprovada. A investigação anterior permanece na conversa que a produziu. O que entra aqui é o que essa aprovação fixou, com a origem de cada exemplo e com as pendências que a própria aprovação deixou abertas.

## 1. Hierarquia

1. Hans Decoz, página atual *Pinnacle Cycles*, [worldnumerology.com/numerology-pinnacles](https://www.worldnumerology.com/numerology-pinnacles/). Referência principal.
2. Hans Decoz com Tom Monte, *Numerology: Key to Your Inner Self*, edição Perigee de 2002. Referência complementar. O trecho de duração consultado é o capítulo 6, páginas impressas 218–219. O trecho de Ano Pessoal consultado é as páginas 180–181.
3. Roberto Machado, *Numerologia Pitagórica*, 6.ª edição, 2014. Comparação metodológica brasileira. Não é a regra.
4. Outras escolas. Fontes complementares. Não entram na conta.

A data válida continua a da ADR [0018](../decisions/0018-data-de-nascimento.md). O Caminho usado na duração continua o da ADR [0019](../decisions/0019-caminho-de-vida.md). Os Ciclos de Vida, ADR [0021](../decisions/0021-ciclos-de-vida.md), não fornecem número, duração nem fronteira dos Pináculos.

## 2. Itens aprovados em 07/12/2026

1. Quatro Pináculos: P1 = mês + dia, P2 = dia + ano, P3 = P1 + P2, P4 = mês + ano. P3 usa os resultados finais de P1 e de P2 e preserva os mestres nessa soma.
2. Redução dos componentes pelo método atual de Decoz. Mês, dia e ano são reduzidos antes das somas. 11, 22 e 33 permanecem. A redução é iterativa e a parada olha o valor atual. 13, 14, 16, 19 e os outros compostos que não sejam mestres continuam.
3. 11, 22 e 33 permanecem nos quatro resultados. Os outros compostos seguem até um dígito ou até um mestre.
4. Duração pela página atual. `T = 36 − d`, com o Caminho mestre reduzido só nessa subtração: 11 → 2, 22 → 4, 33 → 6. O segundo e o terceiro duram nove anos. O quarto ocupa o restante da vida. As idades da fórmula são `T`, `T + 9` e `T + 18`.
5. A hierarquia da seção 1. As metodologias não se misturam.
6. O livro de 2002 relaciona as mudanças aos Anos Pessoais 9 e 1. Essa frase não é regra operacional de transição.

## 3. Divergência documental da duração

A página atual manda reduzir o Caminho mestre a um dígito antes de subtrair de 36. O exemplo numérico dessa página é o Caminho 8, idade 28.

O livro de 2002, páginas 218–219, apresenta 36 menos o Caminho, nove anos, nove anos e o restante da vida. O exemplo é 15/05/1949, Caminho 7, com término aos 29, aos 38 e aos 47. O trecho consultado não instrui a redução de 11, 22 ou 33. A aprovação adota a página atual e mantém o silêncio do trecho como divergência. Não conclui que a página tenha revogado o livro, nem compara a edição Avery de 1994 com a Perigee de 2002.

Machado, 2014, também usa 36 menos o caminho na comparação, com componentes levados a um dígito e com um exemplo de idades só para o caminho 3. Essa comparação não entra na regra. No nascimento 11/05/1984, o segundo Pináculo publicado é 33. A redução do dia 11 e do ano 22 a um dígito, antes da soma, produz 6.

## 4. Anos Pessoais 9 e 1

As páginas 180–181 do livro de 2002 colocam o Ano Pessoal de janeiro a dezembro, com cúspide de três meses, e rejeitam o aniversário como início desse ano. As páginas 218–219 dizem que a mudança de Pináculo ocorre durante os Anos Pessoais 9 e 1.

Em 15/05/1949, a idade da fórmula é 29 e cai no ano civil 1978. O Ano Pessoal de 1978 é 9. O de 1979 é 1. A compatibilidade não escolhe o dia. A cúspide não passa a ser fronteira do Pináculo. P14 permanece pendente.

## 5. Exemplos

A forma interna da data é `YYYY-MM-DD`. 11/05/1984 é `1984-05-11`.

| Caso | Data | P1 | P2 | P3 | P4 | Origem |
| --- | --- | --- | --- | --- | --- | --- |
| TC-PIN-1984 | `1984-05-11` | 7 | 33 | 4 | 9 | Publicada nos números. Relatório demonstrativo de World Numerology para 11 de maio de 1984 |
| TC-PIN-1949 | `1949-05-15` | 11 | 11 | 22 | 1 | Números publicados na página atual. Idades 29, 38 e 47 publicadas no livro de 2002 |
| TC-PIN-2002 | `2002-11-18` | 2 | 4 | 6 | 6 | Reconstruída. Não é exemplo de autor |

`1984-05-11`: mês 5, dia 11, ano 22. P1 = 16 → 7. P2 = 33. P3 = 40 → 4. P4 = 27 → 9. O Caminho é 11. A duração usa 2, e `T = 34`. As idades 34, 43 e 52 são aplicação da regra. Não são idades citadas como fonte a partir do relatório demonstrativo.

`1949-05-15`: mês 5, dia 6, ano 5. P1 = 11. P2 = 11. P3 = 22. P4 = 10 → 1. O Caminho é 7. `T = 29`. As idades 29, 38 e 47 estão no livro. O dia não está.

`2002-11-18`: mês 11, dia 9, ano 4. P1 = 20 → 2. P2 = 13 → 4. P3 = 6. P4 = 15 → 6. O Caminho é 6. `T = 30`. Somar o dia 18 sem reduzir produz 11, 22, 33 e 6, e essa conta não é o resultado.

## 6. Dedução sobre 33 no terceiro Pináculo

A investigação, aplicando a redução dos componentes antes das somas, não encontrou ocorrência de 33 no terceiro Pináculo. Isso é dedução matemática da regra investigada. Não é proibição escrita por Decoz. A varredura não foi depositada neste repositório de forma reproduzível. A aprovação não a transforma em invariante. Os casos de teste não exigem a ausência de 33 em P3.

## 7. Pendências que a aprovação manteve abertas

- Dia exato da transição.
- Aniversário ou ano civil como fronteira operacional.
- Se os nove anos são intervalos exatos entre aniversários.
- Nascimento em 29 de fevereiro.
- Horário de nascimento.
- Fuso horário.
- Cúspides dos Anos Pessoais aplicadas aos Pináculos.

Nenhum desses pontos é resolvido com a fronteira, a tabela ou o 1.º de março dos Ciclos de Vida.

## 8. Fora desta proposta

A ADR 0022, a especificação e os casos de teste foram escritos com a aprovação. Continuam fora:

- Implementar cálculo ou mudar `METHODOLOGY_STATUS`.
- Liberar `assertMethodologyApproved()`.
- P13 a P18 e P20. P17 continua esperando o dia exato e a decisão dos desafios.
- Texto de interpretação dos Pináculos. A pesquisa de 08/12/2026 está em [PINNACLES_SOURCE_RESEARCH_2026-12-08.md](PINNACLES_SOURCE_RESEARCH_2026-12-08.md). Os números 1 a 9 e 11 foram aprovados em 08/12/2026 na versão 0.5 de [PINNACLES_ENTRIES_PROPOSAL.md](PINNACLES_ENTRIES_PROPOSAL.md). O registro é [PINNACLES_ENTRIES_DECISION_RECORD.md](PINNACLES_ENTRIES_DECISION_RECORD.md). Essa aprovação não inclui 22 nem 33 e não muda esta regra.
