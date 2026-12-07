# 0020. Dia de Nascimento — política de cálculo e preservação de mestres

- Status: Aceita
- Data: 2026-12-07

## Contexto

P10 estava pendente. A aprovação humana aceitou a proposta revisada em [BIRTH_DAY_PROPOSAL.md](../methodology/BIRTH_DAY_PROPOSAL.md). Esta decisão vale para o MVP da metodologia numerológica pitagórica. A data já validada vem da decisão [0018](0018-data-de-nascimento.md). O Caminho de Vida permanece na decisão [0019](0019-caminho-de-vida.md) e não é a fonte desta regra. O motor não passa a `approved` por esta decisão.

## Decisão

O Dia de Nascimento é um indicador independente do Caminho de Vida. A finalidade dele é o dia do mês. A finalidade do Caminho é a soma do dia, do mês e do ano já reduzidos. Nos dias de 1 a 31, o resultado principal pode coincidir com o componente do dia já gravado no Caminho. Essa coincidência não transfere a soma, o mês, o ano nem a lista que inclui 33.

A entrada é o dia inteiro de uma data já aceita pela decisão 0018. Este indicador não valida o calendário outra vez. Data incompleta ou inválida não produz Dia de Nascimento e não invalida Expressão, Alma nem Personalidade.

A redução parte desse dia e continua até encontrar 11, 22 ou um algarismo de 1 a 9. Enquanto o valor for maior que 9 e não for 11 nem 22, ele é substituído pela soma dos algarismos. Cada substituição é um passo da sequência.

11 e 22 são o resultado principal quando aparecem. 33 não faz parte da lista de mestres deste indicador. Um dia válido não chega a 33.

13, 14, 16, 19 e qualquer outro inteiro fora de 11 e 22 seguem até um algarismo. Não são resultado principal e não são capítulo do Mapa.

A raiz secundária é a raiz do mestre. Fica registrada e não substitui o resultado principal. Para 11, a raiz secundária é 2. Para 22, a raiz secundária é 4. Nos outros indicadores, o mesmo papel se chama raiz não aplicada. Neste indicador, o nome é raiz secundária.

O dia original de calendário permanece armazenado como dado de origem. Não constitui um segundo indicador, não gera um segundo resultado e não recebe interpretação independente no MVP. O uso editorial desse dia fica reservado a P18. O dia 11 e o dia 29 podem ter o mesmo resultado principal, 11. A trilha conserva as duas origens.

Exemplos:

- Dia 11. Não há redução. Resultado principal 11. Raiz secundária 2. Mestre preservado.
- Dia 22. Não há redução. Resultado principal 22. Raiz secundária 4. Mestre preservado.
- Dia 29. Sequência: 2 + 9 = 11. Não há resultado intermediário além dessa parada. Resultado principal 11. Raiz secundária 2. Mestre preservado. A origem 29 permanece.
- Dia 13. Sequência: 1 + 3 = 4. Resultado principal 4. 13 não é preservado.
- Dia 19. Sequência: 1 + 9 = 10, depois 1 + 0 = 1. O resultado intermediário é 10. O resultado principal é 1. 19 e 10 não são preservados.

`1987-01-22` tem resultado principal 22 e raiz secundária 4. O Caminho dessa data continua 3, pela decisão 0019.

A trilha, quando a data foi aceita, guarda em separado:

- a data de nascimento de origem
- o dia de calendário extraído
- a sequência ordenada de operações matemáticas executadas, com cada redução e o respectivo resultado intermediário, quando houver
- o resultado principal
- a raiz secundária, quando o resultado principal for 11 ou 22
- a indicação de que um mestre foi preservado, quando o resultado principal for 11 ou 22
- a versão da metodologia

O formato do identificador de versão continua em P20. A mesma data e a mesma versão refazem o resultado. A trilha do Caminho não substitui esta.

## Consequências

P10 fica resolvida. P4 continua parcial: pináculos, desafios, ciclos, ano pessoal e mês pessoal seguem sem política. P11 a P18 não recebem fórmula nem texto por esta decisão. P18 conserva a reserva do dia original como contexto editorial futuro.

Esta decisão não altera as decisões 0018 e 0019. Não libera o motor, não implementa cálculo e não muda o status global da metodologia.
