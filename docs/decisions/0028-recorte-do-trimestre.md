# 0028. Recorte do Trimestre no Relatório de Ciclos

- Status: Aceita
- Data: 2026-12-07

## Contexto

Em 07/12/2026 o usuário aprovou quatro decisões sobre a proposta 0.1 registrada em [QUARTER_WINDOW_PROPOSAL.md](../methodology/QUARTER_WINDOW_PROPOSAL.md). A janela é o trimestre civil. A pessoa escolhe o trimestre. Os limites de consulta são os das decisões [0026](0026-ano-pessoal.md) e [0027](0027-mes-pessoal-e-dia-pessoal.md). O dia 29 de fevereiro não altera o trimestre civil.

A investigação não encontrou, em Hans Decoz, fórmula ou regra numerológica de trimestre. A decisão é convenção de produto. Esta decisão não altera as ADRs anteriores. Não implementa cálculo e não muda o status global da metodologia.

## Decisão

P16 organiza o relatório de Ciclos no tempo e na apresentação. Não cria indicador numerológico, fórmula, número de trimestre nem metodologia adicional. O trimestre agrupa três resultados de Mês Pessoal já definidos pela decisão 0027. Cada mês conserva o próprio número. Os três resultados não são somados, a soma não é reduzida e não há número trimestral. Não há interpretação numerológica do trimestre. Os textos continuam em P18.

A janela é o trimestre civil, em quatro períodos fixos de meses civis inteiros:

1. Janeiro, fevereiro e março.
2. Abril, maio e junho.
3. Julho, agosto e setembro.
4. Outubro, novembro e dezembro.

A pessoa escolhe o ano civil e o trimestre que deseja consultar. A data atual não seleciona o trimestre. O trimestre escolhido não é apresentado como período numerologicamente vigente nem como influência especial. A escolha não depende da data de nascimento, do aniversário, da compra, da renovação nem da assinatura.

A consulta usa integralmente os limites das decisões 0026 e 0027. Ano civil anterior ao nascimento não é oferecido. O ano civil de nascimento é oferecido, inclusive antes do aniversário. Anos posteriores seguem as mesmas regras já aprovadas. Essa restrição continua de produto. Não é regra declarada por Decoz.

O dia 29 de fevereiro não altera os quatro períodos. Fevereiro permanece no primeiro trimestre, com 28 ou com 29 dias. Não há regra especial de aniversário, hora ou fuso para este recorte. A validade de uma data consultada continua a da decisão [0018](0018-data-de-nascimento.md). Uma data inválida não produz Mês Pessoal nem Dia Pessoal e não move fevereiro de trimestre.

Três meses contados a partir do aniversário, e três meses contados a partir da compra ou da renovação, não entram no cálculo nem na apresentação do MVP.

Decoz não apresenta fórmula ou regra numerológica própria de trimestre. Machado/ABRAN não entra nesta janela.

## O que permanece em aberto

Os textos continuam em P18. O esquema de versão continua em P20. A duração da cúspide do Ano Pessoal e do Mês Pessoal não foi escolhida: as decisões 0026 e 0027 já determinam não calculá-la. Se o período cobrado na assinatura é o mesmo trimestre consultado, e se “revisão de ciclo” e “revisão trimestral” são o mesmo registro, continuam fora desta decisão.

## Consequências

P16 fica resolvida na organização e na apresentação. O produto mostra os três Meses Pessoais do trimestre civil escolhido pela pessoa. Não mostra um número de trimestre, uma soma, um vigente nem uma influência do período.

A trilha, quando a data de nascimento foi aceita e o ano está no intervalo oferecido, guarda o ano civil escolhido, o índice do trimestre escolhido e os três meses civis. Cada mês guarda a trilha da decisão 0027. A trilha do trimestre não guarda soma dos três dígitos, número trimestral, data atual como seletor, aniversário, compra, renovação, assinatura, hora, fuso nem vigente.

Ano anterior ao nascimento não é oferecido e não produz os três meses. Data de nascimento incompleta ou inválida também não produz os meses e não invalida os indicadores do nome.

Esta decisão não libera o motor, não implementa cálculo e não muda `METHODOLOGY_STATUS`.

## Fora desta decisão

Criar número trimestral. Somar ou reduzir os três meses. Selecionar o trimestre pela data atual. Tratar o trimestre como vigente ou como influência. Contar três meses desde o aniversário, desde a compra ou desde a renovação. Aprovar texto de interpretação. A implementação no motor.
