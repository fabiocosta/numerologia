# 0026. Ano Pessoal — cálculo e apresentação no MVP

- Status: Aceita
- Data: 2026-12-07

## Contexto

Em 07/12/2026 o usuário aprovou a proposta 0.1 registrada em [PERSONAL_YEAR_PROPOSAL.md](../methodology/PERSONAL_YEAR_PROPOSAL.md). As páginas atuais de Hans Decoz consultadas em 07/12/2026 publicam três trilhas que, nos exemplos conferidos, chegam ao mesmo dígito. A trilha escolhida é a soma integral. As outras duas permanecem apresentações da mesma fonte e não são o cálculo.

Esta decisão não altera as ADRs anteriores. A relação do livro de 2002 entre Pináculos e Anos Pessoais 9 e 1 continua o que a decisão [0025](0025-temporalidade-dos-pinaculos.md) já fixou: contexto, sem governar a transição dos Pináculos. Não implementa cálculo e não muda o status global da metodologia.

## Decisão

O Ano Pessoal de uma data já aceita e de um ano de referência explícito é a redução da soma integral:

`mês de nascimento + dia de nascimento + ano de referência`

O mês e o dia entram como estão na data. O ano de referência entra por extenso, com quatro algarismos. `2026` não é substituído por `26`.

A redução segue até um único dígito de 1 a 9. 11, 22 e 33 não são resultado deste indicador: seguem para 2, 4 e 6. A política é a redução plena sobre essa soma. Não herda a lista de Expressão, Alma, Personalidade, Caminho de Vida, Dia de Nascimento, Ciclos de Vida, Pináculos nem Desafios, e não transfere a própria lista a esses indicadores.

O ano de referência é parâmetro do cálculo. Não depende exclusivamente do relógio do sistema.

No MVP, a consulta é oferecida a partir do ano civil de nascimento, inclusive, e nos anos posteriores. Anos anteriores ao nascimento não são oferecidos. Essa restrição é de produto. Não é regra declarada por Decoz. A validação do intervalo é independente da fórmula.

O resultado é apresentado como o Ano Pessoal associado ao ano civil consultado. O MVP não determina um único Ano Pessoal vigente numa data. Não calcula cúspide. Não há transição automática. Não afirma que a influência começa só em 1.º de janeiro nem que começa no aniversário. A sobreposição descrita por Decoz permanece contexto e não vira calendário operacional.

29 de fevereiro, hora de nascimento e fuso horário não entram na fórmula. O cálculo usa o mês e o dia registrados e o ano de referência. A fronteira de 1.º de março dos Ciclos de Vida não é importada. A hora de Machado/ABRAN também não.

Machado/ABRAN permanece comparação. A soma das partes reduzidas, a preservação de 11 e 22 e o período de aniversário a aniversário não entram no motor.

## O que permanece em aberto

Mês Pessoal e Dia Pessoal continuam em P15. Os textos de 1 a 9 continuam em P18. A duração da cúspide não foi escolhida: a decisão é não calculá-la no MVP.

## Consequências

P14 fica resolvida no cálculo e na apresentação. O produto mostra o número do ano civil consultado e não escolhe um vigente. P15 e P18 não recebem fórmula nem texto. P4 continua parcial porque o mês pessoal segue sem política. P16 e P20 não recebem regra.

A trilha, quando a data foi aceita e o ano de referência está no intervalo oferecido, guarda o mês, o dia, o ano de referência, a soma original, as etapas da redução e o dígito final. Não guarda 11, 22 ou 33 como resultado. Não guarda Número de Sol, partes pré-reduzidas, cúspide, hora, fuso nem Ano Pessoal vigente.

Uma consulta anterior ao ano de nascimento não produz número. Data incompleta ou inválida também não produz Ano Pessoal e não invalida os indicadores do nome.

Esta decisão não libera o motor, não implementa cálculo e não muda `METHODOLOGY_STATUS`.

## Fora desta decisão

Escolher outra das três trilhas de Decoz como cálculo. Fixar a duração da cúspide. Importar o aniversário ou a hora de Machado/ABRAN. Aprovar Mês Pessoal, Dia Pessoal ou os textos de 1 a 9. A implementação no motor.
