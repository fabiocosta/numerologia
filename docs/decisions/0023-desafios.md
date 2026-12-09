# 0023. Desafios — estrutura e redução

- Status: Aceita
- Data: 2026-12-07

## Contexto

P13 estava pendente. Em 07/12/2026 o usuário aprovou a estrutura matemática dos Desafios baseada em Hans Decoz. A proposta registrada em [CHALLENGES_PROPOSAL.md](../methodology/CHALLENGES_PROPOSAL.md) separa essa conta das pendências temporais. Esta decisão registra o que foi aprovado. Não implementa cálculo e não altera o status global da metodologia.

A data válida vem da decisão [0018](0018-data-de-nascimento.md). A redução dos componentes desta conta não altera o Caminho de Vida da decisão [0019](0019-caminho-de-vida.md) nem os Pináculos da decisão [0022](0022-pinaculos.md). Os Ciclos de Vida, na decisão [0021](0021-ciclos-de-vida.md), são outro indicador. A tabela, o aniversário e a regra de 29 de fevereiro dos ciclos não entram aqui. As idades da fórmula dos Pináculos também não entram. O motor não passa a `approved` por esta decisão.

## Decisão

Há quatro Desafios, nesta ordem, para uma data já aceita:

- D1 = |mês − dia|
- D2 = |dia − ano|
- D3 = |D1 − D2|
- D4 = |mês − ano|

D3 é o desafio principal. A página atual de Decoz o descreve como presente durante toda a vida. Essa frase não escolhe o dia em que D1, D2 ou D4 passam a vigorar.

A diferença é absoluta. Não há resultado negativo.

Data incompleta ou inválida não produz Desafios e não invalida Expressão, Alma nem Personalidade.

### Redução dos componentes

O método é o da página atual de Hans Decoz. Mês, dia e ano são reduzidos individualmente a um único dígito antes das subtrações. A redução é iterativa. Enquanto o valor atual for maior que 9, é substituído pela soma dos algarismos. 11, 22 e 33 também seguem:

- 11 → 2
- 22 → 4
- 33 → 6

Essa redução vale só para o operando do Desafio. O Caminho de Vida permanece o resultado da decisão 0019. O Pináculo permanece o resultado da decisão 0022.

O dia 22 de `1987-01-22` entra nesta conta como 4. O ano 22 de `1984-05-11` entra como 4. O dia 11 dessa mesma data entra como 2.

### Resultados

Com os componentes já reduzidos a um dígito, cada diferença fica entre 0 e 8, inclusive. Zero é resultado válido. Não é o estado `empty` do nome. 9, 11, 22 e 33 não são resultado deste indicador.

### O que a fonte diz sobre os números

Os significados de 0 a 8 publicados na página atual de Decoz ficam como referência documental da fonte. A redação interpretativa do produto continua em P18. Esta decisão não cria texto próprio.

### Comparação que não entra na conta

Roberto Machado, na transcrição consultada da 6.ª edição de *Numerologia Pitagórica*, 2014, descreve três desafios: a diferença entre dia e mês até os 28 anos, a diferença entre mês e ano dos 29 aos 56, e a diferença desses dois por toda a vida. Não há o par `|dia − ano|` como desafio próprio. O zero, nesse texto, desafia os nove números ao mesmo tempo. A página institucional da ABRAN consultada não publica essa subtração. Machado permanece comparação. Não participa do cálculo do MVP. Não há seletor de metodologia.

## Pendências que permanecem abertas

Esta decisão não escolhe:

- a idade exata de início e de término de D1, D2 e D4
- se o aniversário ou o ano civil é a fronteira
- o tratamento de nascimento em 29 de fevereiro
- o uso de horário de nascimento
- o uso de fuso horário
- o desafio vigente segundo a idade
- qual formulação de Decoz fecha o segundo desafio, entre as frases divergentes das páginas atuais e a do relatório de 2003

Esses pontos permanecem em P17. As regras dos Ciclos de Vida e as idades dos Pináculos não os preenchem.

## Exemplos

As contas estão em [TEST_CASES.md](../methodology/TEST_CASES.md). Nenhum número entrou no motor.

| Data interna | Mês | Dia | Ano | D1 | D2 | D3 | D4 | Origem |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `1987-01-22` | 1 | 4 | 7 | 3 | 3 | 0 | 6 | Aplicação da regra aprovada. O Caminho dessa data continua 3, pela decisão 0019. O zero é resultado |
| `1962-07-03` | 7 | 3 | 9 | 4 | 6 | 2 | 2 | Números publicados na página atual *The Challenges*, no exemplo de 7/3/1962 |
| `1936-10-12` | 1 | 3 | 1 | 2 | 2 | 0 | 0 | Números publicados na página atual de procedimentos matemáticos. Os dois zeros são resultado |
| `1991-07-07` | 7 | 7 | 2 | 0 | 5 | 5 | 5 | Números publicados no relatório Decoz de 1985/2003. As idades impressas nesse relatório não são a regra |
| `1984-05-11` | 5 | 2 | 4 | 3 | 2 | 1 | 1 | Aplicação. O dia 11 e o ano 22 foram reduzidos antes da subtração |

## Consequências

P13 fica resolvida na especificação, no âmbito desta decisão. P4 continua parcial: ano pessoal e mês pessoal seguem sem política. P17 continua pendente: o desafio vigente e as idades não foram aprovados. P18 não recebe o texto do produto. P14, P15, P16 e P20 não recebem fórmula nem texto por esta decisão.

Esta decisão não altera as decisões 0018, 0019, 0020, 0021 e 0022. Não libera o motor, não implementa cálculo e não muda o status global da metodologia.

## Fora desta decisão

Ano pessoal, mês pessoal, trimestre, pináculo vigente, desafio vigente, interpretação do produto e o formato da versão. As idades e as fronteiras temporais. A implementação no motor. A mudança de `METHODOLOGY_STATUS`.
