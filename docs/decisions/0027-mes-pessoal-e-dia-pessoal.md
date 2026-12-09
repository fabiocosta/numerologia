# 0027. Mês Pessoal e Dia Pessoal — cálculo e apresentação no MVP

- Status: Aceita
- Data: 2026-12-07

## Contexto

Em 07/12/2026 o usuário aprovou integralmente a proposta 0.2 registrada em [PERSONAL_MONTH_DAY_PROPOSAL.md](../methodology/PERSONAL_MONTH_DAY_PROPOSAL.md). As páginas atuais de Hans Decoz consultadas em 07/12/2026 publicam a soma longa e a forma curta. Nos casos conferidos, o dígito coincide. A trilha escolhida é a soma longa.

Esta decisão não altera as ADRs anteriores. O Ano Pessoal continua o da decisão [0026](0026-ano-pessoal.md). A data consultada continua a da decisão [0018](0018-data-de-nascimento.md). Não implementa cálculo e não muda o status global da metodologia.

## Decisão

O Mês Pessoal é a redução da soma longa:

`mês de nascimento + dia de nascimento + ano de referência + mês civil`

O Dia Pessoal é a redução da soma longa:

`mês de nascimento + dia de nascimento + ano de referência + mês civil + dia civil`

A forma curta, Ano Pessoal já reduzido mais o mês civil, ou Mês Pessoal já reduzido mais o dia civil, chega ao mesmo dígito quando a redução segue até 1–9. É equivalência de dígito. Não é segunda metodologia. A trilha gravada é a soma longa.

O mês civil entra inteiro, de 1 a 12. Outubro é 10, novembro é 11 e dezembro é 12. Usar 12 para dezembro é convenção deste projeto, diante da página mensal de Decoz que, no parágrafo da virada, reduz 12 a 3 antes da soma. Os dígitos conferidos coincidem. As trilhas diferem. Não se afirma que todas as páginas de Decoz escrevem dezembro como 12.

O dia civil entra inteiro. A data consultada só produz número quando é um dia real na política da decisão 0018. Data impossível não é corrigida. Data incompleta não produz número. `2026-02-29` não entra. `2024-02-29` entra como mês 2 e dia 29.

A redução segue até um dígito de 1 a 9. 11, 22 e 33 não são resultado destes indicadores: seguem para 2, 4 e 6. A lista é própria do Mês Pessoal e do Dia Pessoal. Não altera Caminho de Vida, Ciclos de Vida, Pináculos nem Desafios, e não recebe a lista deles.

Caminho de Vida, ano de nascimento, Ciclos de Vida, Pináculos e Desafios não entram na fórmula. O ano de referência é o da decisão 0026, com quatro algarismos.

O resultado é o número do mês civil consultado e, no Dia Pessoal, o número do dia civil desse mês. O MVP não determina um mês ou um dia vigente por influência. Não calcula cúspide. Não afirma que uma pessoa está sob um mês específico por causa de uma cúspide. Uma nota explicativa geral pode registrar a sobreposição descrita por Decoz, sem duração e sem previsão individualizada.

A passagem de dezembro a janeiro, e a passagem do último dia de um mês ao dia 1 do seguinte, decorrem da troca do ano ou do mês na soma. Não são regra extra de calendário.

Não há regra especial de cúspide, hora ou fuso para 29 de fevereiro. A validade da data é a da decisão 0018. A hora de Machado/ABRAN não entra.

No MVP, mês e dia só são oferecidos a partir do ano civil de nascimento, inclusive, e nos anos posteriores. Dentro do ano de nascimento, o período anterior ao aniversário continua oferecido. Essa restrição é de produto, a mesma da decisão 0026. Não é regra declarada por Decoz. A validação do intervalo é independente da soma.

Machado/ABRAN e os artigos de Carlos José Berzoti permanecem comparação. Não entram no motor.

Os textos, inclusive o efeito dos compostos 16 e 25, continuam em P18. Esses compostos seguem reduzindo e não são resultado.

## O que permanece em aberto

O recorte do trimestre continua em P16. Os textos continuam em P18. O esquema de versão continua em P20. A duração da cúspide não foi escolhida: a decisão é não calculá-la.

## Consequências

P15 fica resolvida no cálculo e na apresentação do Mês Pessoal e do Dia Pessoal. O produto mostra o número do mês civil e do dia civil consultados e não escolhe um vigente. P16, P18 e P20 não recebem regra nem texto.

A trilha do Mês Pessoal, quando a data de nascimento foi aceita, a data consultada é válida e o ano está no intervalo oferecido, guarda o mês e o dia de nascimento, o ano de referência, o mês civil inteiro, a soma original, as etapas e o dígito. A trilha do Dia Pessoal guarda também o dia civil inteiro. Nenhuma das duas guarda 11, 22 ou 33 como resultado, a forma curta como cálculo, cúspide individual, hora, fuso nem vigente.

Ano anterior ao nascimento não é oferecido e não produz número. Data consultada inválida ou incompleta também não produz número e não invalida os indicadores do nome.

Esta decisão não libera o motor, não implementa cálculo e não muda `METHODOLOGY_STATUS`.

## Fora desta decisão

Adotar a apresentação que reduz dezembro a 3 como trilha. Calcular cúspide individual. Importar Caminho de Vida, Machado/ABRAN ou os artigos de Berzoti. Aprovar textos de 16 e 25. Escolher o trimestre. A implementação no motor.
