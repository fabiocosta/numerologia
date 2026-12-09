# Proposta — temporalidade dos desafios

Status: **aceita em 07/12/2026 na apresentação do MVP**. O usuário aprovou explicitamente. A formalização é a ADR [0024](../decisions/0024-temporalidade-dos-desafios.md). Os quatro números continuam na ADR [0023](../decisions/0023-desafios.md) e na proposta [CHALLENGES_PROPOSAL.md](CHALLENGES_PROPOSAL.md). Em 08/12/2026 a ADR [0030](../decisions/0030-apresentacao-interpretativa-das-faixas-dos-desafios.md) autorizou mostrar faixas como referência interpretativa. A tabela abaixo continua registro de pesquisa. Não virou regra de cálculo. A ADR 0024 não foi substituída. O motor permanece `pending`. Nenhum cálculo foi implementado. O status geral da metodologia não muda com este arquivo.

A metade de P17 que trata do Pináculo vigente continua pendente. Esta proposta não a decide.

## 1. O que foi aprovado

1. O MVP apresenta os quatro resultados da ADR 0023.
2. D3 é identificado como o desafio principal. A fonte o descreve como presente durante toda a vida.
3. O MVP não determina nem exibe um único desafio vigente por idade.
4. Não há transição automática.
5. As faixas de Machado/ABRAN não entram na temporalidade exibida.
6. Não há fronteira por aniversário nem por ano civil.
7. Não há regra de 29 de fevereiro, de hora nem de fuso, porque não há transição a calcular.

`1987-01-22` continua 3, 3, 0 e 6. D3 é 0 e é o principal. Nenhuma idade é preenchida para essa data.

## 2. O que fica só como contexto

As faixas abaixo foram lidas em 07/12/2026, salvo o relatório, cujo copyright é 1985 e 2003 e que foi relido na mesma data. São informação documental. Não escolhem o período de uma pessoa. Não fecham a divergência entre as frases.

| Peça | Classe | Primeiro | Segundo | Principal | Quarto |
| --- | --- | --- | --- | --- | --- |
| Página atual *The Challenges* | Primária | Do nascimento até cerca de 30 a 35 | Até cerca de 35 a 55/60 | Toda a vida | Mais sentido a partir de cerca de 55/60 |
| Página atual de cálculo próprio | Primária | Do nascimento até cerca de 30 a 35 | Até cerca de 55/60 | Toda a vida | A partir de cerca de 55/60 |
| Amostra atual do aplicativo, nascimento 12/10/1981 | Primária, texto de um relatório | Até cerca de 30 a 35 | Dos cerca de 30 até os 55 | Toda a vida | A partir de cerca de 60 |
| Relatório Decoz de 1985/2003 | Primária, material histórico. As idades são texto geral do modelo | Até cerca de 30 a 35 | Até cerca de 35 a 40 | Do nascimento até a morte | A partir de cerca de 45 |

A página de desafios diz que as durações não são fechadas, que os períodos são mais fluidos que os ciclos, que se sobrepõem por vários anos e que podem ser bem mais curtos ou mais longos. A página de cálculo próprio repete a fluidez e fala em sobreposição de muitos anos. O relatório de 2003 diz que os períodos são fluidos e que os quatro estão presentes desde o nascimento. Nenhuma dessas peças nomeia aniversário, 1.º de janeiro, 29 de fevereiro, hora ou fuso.

As idades do relatório de 2003 não saem do Caminho de Vida. No mesmo relatório, o pináculo traz uma idade própria. Os desafios repetem faixas gerais.

## 3. Comparação que não entra na exibição

A transcrição consultada da 6.ª edição de Roberto Machado, 2014, descreve três desafios com idades fixas: a diferença entre dia e mês do nascimento aos 28 anos, a diferença entre mês e ano dos 29 aos 56, e a diferença desses dois por toda a vida. O texto as chama de preestabelecidas e diz que acompanham os ciclos dessa escola. O exemplar impresso não foi cotejado. A página institucional da ABRAN consultada em 07/12/2026 não publica essa subtração nem essas idades.

Em `1987-01-22`, essa leitura comparativa daria 3 até os 28, 6 dos 29 aos 56, e 3 por toda a vida. O MVP continua 3, 3, 0 e 6, sem faixa etária.

## 4. Fora desta proposta

- Implementar cálculo, transição automática ou mudar `METHODOLOGY_STATUS`.
- Liberar `assertMethodologyApproved()`.
- Alterar as decisões 0021, 0022 e 0023.
- Escolher uma das frases de Decoz como regra de idade.
- O Pináculo vigente e o dia da transição dos Pináculos.
- P14, P15, P16, P18 e P20.
