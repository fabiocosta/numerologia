# 0022. Pináculos — estrutura, redução e duração

- Status: Aceita
- Data: 2026-12-07

## Contexto

P12 estava pendente. Em 07/12/2026 o usuário aprovou explicitamente a proposta metodológica P12 — Pináculos, versão 0.2, na íntegra. A proposta registrada em [PINNACLES_PROPOSAL.md](../methodology/PINNACLES_PROPOSAL.md) é esse texto. Não havia arquivo de proposta antes desta formalização. Esta decisão registra o que foi aprovado. Não implementa cálculo e não altera o status global da metodologia.

A data válida vem da decisão [0018](0018-data-de-nascimento.md). O Caminho de Vida usado na duração vem da decisão [0019](0019-caminho-de-vida.md). A lista de mestres do Caminho não é transferida: na duração, 11, 22 e 33 entram reduzidos. O Dia de Nascimento, na decisão [0020](0020-dia-de-nascimento.md), é outro indicador. Os Ciclos de Vida, na decisão [0021](0021-ciclos-de-vida.md), são outro indicador. A tabela, o aniversário e a regra de 29 de fevereiro dos ciclos não entram aqui. O motor não passa a `approved` por esta decisão.

## Decisão

Há quatro Pináculos, nesta ordem, para uma data já aceita:

- P1 = mês + dia
- P2 = dia + ano
- P3 = P1 + P2
- P4 = mês + ano

P3 soma os resultados finais de P1 e de P2. O mestre preservado entra com o próprio valor. A raiz não o substitui nessa soma.

Data incompleta ou inválida não produz Pináculos e não invalida Expressão, Alma nem Personalidade.

### Redução dos componentes

O método é o de Hans Decoz na página atual. Mês, dia e ano são reduzidos individualmente antes das somas. A redução é iterativa. Enquanto o valor atual for maior que 9 e não for 11, 22 nem 33, é substituído pela soma dos algarismos. A parada olha esse valor atual. 11, 22 e 33 permanecem. 13, 14, 16, 19 e os demais compostos que não sejam esses mestres continuam até um dígito ou até um mestre.

O dia de calendário não entra inteiro na soma quando a redução produz outro valor. O dia 15 entra como 6. O dia 18 entra como 9.

### Redução dos resultados

11, 22 e 33 permanecem nos resultados dos quatro Pináculos. Qualquer outro composto segue até um dígito ou até um mestre, pela mesma parada. 10 segue para 1. 16 segue para 7. 20 segue para 2. 27 segue para 9. 40 segue para 4. A raiz 2, 4 ou 6 de um resultado 11, 22 ou 33 fica registrada e não substitui o número.

### Duração

A duração é a regra atual da página *Pinnacle Cycles* de Hans Decoz.

`T` é a idade da fórmula do primeiro Pináculo:

`T = 36 − d`

`d` é o Caminho de Vida da decisão 0019 quando esse Caminho já é um dígito de 1 a 9. Quando o Caminho é mestre, `d` é a raiz usada só nesta subtração:

- 11 → 2
- 22 → 4
- 33 → 6

O Caminho permanece o resultado da decisão 0019. O dígito da duração não o substitui.

O segundo Pináculo dura nove anos. O terceiro Pináculo dura nove anos. O quarto Pináculo ocupa o restante da vida. As idades da fórmula, no mesmo sentido do exemplo publicado que termina aos 29, aos 38 e aos 47, são `T`, `T + 9` e `T + 18`. O quarto não tem idade final.

A página atual publica um exemplo numérico: Caminho 8, primeiro Pináculo até a idade 28. `36 − 8 = 28`.

O livro de 2002, Hans Decoz com Tom Monte, *Numerology: Key to Your Inner Self*, edição Perigee, capítulo 6, páginas impressas 218–219, apresenta a fórmula 36 menos o Caminho, os dois blocos de nove anos e o restante da vida. O exemplo publicado é o nascimento em 15/05/1949, Caminho 7: o primeiro termina aos 29, o segundo aos 38 e o terceiro aos 47. O trecho consultado não determina expressamente a redução dos Caminhos mestres. A página atual determina essa redução. A divergência fica registrada. A regra adotada é a da página atual. Não se afirma, com a documentação comparada, que uma edição tenha substituído a outra. A edição Avery de 1994 e a Perigee de 2002 não foram cotejadas página a página.

### Hierarquia das fontes

1. Hans Decoz, página atual *Pinnacle Cycles*, [worldnumerology.com/numerology-pinnacles](https://www.worldnumerology.com/numerology-pinnacles/): referência principal da estrutura, da redução e da duração.
2. Hans Decoz com Tom Monte, *Numerology: Key to Your Inner Self*, edição Perigee de 2002: referência complementar. As páginas 218–219 sustentam a fórmula e o exemplo do Caminho 7. As páginas 180–181 sustentam o calendário do Ano Pessoal citado abaixo.
3. Roberto Machado, *Numerologia Pitagórica*, 6.ª edição, 2014: comparação metodológica brasileira. Não é regra de cálculo.
4. Outras escolas: fontes complementares. Ficam de fora da conta.

As metodologias não se misturam. A redução de componentes a um só dígito, antes da soma, não é a regra destes Pináculos. Nessa leitura, o segundo Pináculo de 11/05/1984 seria 6. O número publicado é 33.

### Anos Pessoais 9 e 1

O livro de 2002, nas páginas 218–219, relaciona as mudanças de Pináculo aos Anos Pessoais 9 e 1. Nas páginas 180–181, o Ano Pessoal começa em janeiro, termina em dezembro, tem cúspide de três meses nas extremidades, e o livro rejeita a ideia de que o Ano Pessoal começa no aniversário.

Essa relação fica registrada. Não é regra operacional de transição. Não escolhe 1.º de janeiro, o aniversário, nem outro instante. P14 continua sem fórmula. A cúspide do Ano Pessoal não se aplica aos Pináculos por esta decisão.

Para 15/05/1949, `36 − 7 = 29`. O ano civil em que essa idade se completa é 1978. O Ano Pessoal de 1978 é 9 e o de 1979 é 1, tanto por `5 + 15 + ano` quanto por dia e ano já reduzidos. A conta mostra compatibilidade entre a idade da fórmula e a sequência 9/1. Não determina o dia da transição.

### Trilha

Quando a data foi aceita, a trilha guarda em separado a data de origem, o mês, o dia e o ano extraídos, a sequência de redução de cada componente, os quatro resultados com as etapas e o composto intermediário quando houver, o mestre preservado quando o resultado for 11, 22 ou 33, e a raiz 2, 4 ou 6 sem substituir o número. Guarda também o Caminho da decisão 0019, o dígito usado na duração e as idades da fórmula `T`, `T + 9` e `T + 18`. O formato da versão continua em P20.

A trilha não guarda dia de calendário da transição. Esse dia não foi decidido. Também não guarda horário, fuso, cúspide de Ano Pessoal nem o Pináculo vigente de uma data de consulta. O vigente continua em P17.

## Exemplos

As contas estão em [TEST_CASES.md](../methodology/TEST_CASES.md). Nenhum número entrou no motor.

| Data interna | Frase | P1 | P2 | P3 | P4 | Origem |
| --- | --- | --- | --- | --- | --- | --- |
| `1984-05-11` | 11/05/1984 | 7 | 33 | 4 | 9 | Publicada. Relatório demonstrativo de World Numerology para 11 de maio de 1984. As idades da fórmula não vêm desse relatório |
| `1949-05-15` | 15/05/1949 | 11 | 11 | 22 | 1 | Números publicados na página atual. Idades 29, 38 e 47 publicadas no livro de 2002 para o Caminho 7 |
| `2002-11-18` | 18/11/2002 | 2 | 4 | 6 | 6 | Reconstruída pela regra aprovada. Não é exemplo publicado. O dia 18 entra como 9 |

Uma dedução da investigação, sob a redução dos componentes, não encontrou 33 como terceiro Pináculo. Isso não é frase de Decoz e não é proibição textual. A varredura não está reproduzida neste repositório. Não há invariante formal.

## Pendências que permanecem abertas

Esta decisão não escolhe:

- o dia exato da transição
- se o aniversário ou o ano civil é a fronteira operacional
- se os nove anos são intervalos exatos de aniversário a aniversário
- o tratamento de nascimento em 29 de fevereiro
- o uso de horário de nascimento
- o uso de fuso horário
- a aplicação das cúspides dos Anos Pessoais aos Pináculos

As regras dos Ciclos de Vida não preenchem esses pontos. O aniversário e o 1.º de março da decisão 0021 não são a fronteira do Pináculo.

## Alternativas rejeitadas

- Reduzir mês, dia e ano a um dígito antes da soma. O segundo Pináculo publicado de `1984-05-11` é 33, não 6.
- Somar o dia de calendário sem a redução do componente. Em `2002-11-18`, essa leitura produz 11, 22, 33 e 6, e não é o resultado.
- Omitir a redução do Caminho mestre na duração, pelo silêncio do trecho de 2002. A página atual determina a redução, e a regra adotada é essa.
- Converter os Anos Pessoais 9 e 1 em instante de troca.
- Importar a tabela, o aniversário ou o 1.º de março dos Ciclos de Vida.
- Tratar a dedução sobre 33 no terceiro Pináculo como proibição de Decoz ou como invariante.

## Consequências

P12 fica resolvida na especificação, no âmbito desta decisão. P4 continua parcial: desafios, ano pessoal e mês pessoal seguem sem política. P14 não recebe a regra do Ano Pessoal. P17 continua pendente: o Pináculo vigente depende do dia exato, que permanece aberto, e do desafio, que continua em P13. P13, P15, P16, P18 e P20 não recebem fórmula nem texto por esta decisão.

Esta decisão não altera as decisões 0018, 0019, 0020 e 0021. Não libera o motor, não implementa cálculo e não muda o status global da metodologia.

## Fora desta decisão

Desafios, ano pessoal, mês pessoal, trimestre, pináculo vigente, desafio vigente, interpretação e o formato da versão. O dia exato da transição e os demais itens da seção de pendências. A implementação no motor. A mudança de `METHODOLOGY_STATUS`.
