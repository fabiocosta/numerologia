# 0030. Apresentação interpretativa das faixas dos Desafios

- Status: Aceita
- Data: 2026-12-08

## Contexto

A decisão [0023](0023-desafios.md) fixou a conta dos quatro Desafios. A decisão [0024](0024-temporalidade-dos-desafios.md) fixou a apresentação do MVP: os quatro números, a marca de principal no terceiro, e a proibição de determinar um desafio vigente. A decisão [0029](0029-politica-editorial.md) recusa texto de desafio vigente e não é alterada por esta decisão.

Em 08/12/2026 o usuário aprovou mostrar referências aproximadas de idade, só como contextualização interpretativa e autorreflexão. A pesquisa registrada em [CHALLENGE_TEMPORALITY_PROPOSAL.md](../methodology/CHALLENGE_TEMPORALITY_PROPOSAL.md) e o exame em [TEMPORAL_PRESENTATION_CYCLES_AND_CHALLENGES_PROPOSAL.md](../methodology/TEMPORAL_PRESENTATION_CYCLES_AND_CHALLENGES_PROPOSAL.md) continuam o registro das fontes. A proposta de 08/12/2026 recomendava não fechar uma faixa única para o segundo desafio. A decisão humana adotou, para a apresentação, a síntese abaixo. Esta ADR formaliza essa escolha. Não reabre a conta.

Esta decisão não altera fórmula, resultado, redução nem trilha. Não implementa cálculo e não muda o status global da metodologia. Não substitui a decisão 0024. A decisão 0024 permanece Aceita.

## Decisão

O mapa pode mostrar, junto dos quatro números da decisão 0023, estas referências interpretativas:

| Desafio | Referência interpretativa |
| --- | --- |
| Primeiro | Do nascimento até aproximadamente 30–35 anos |
| Segundo | Aproximadamente dos 30–35 até os 55–60 anos |
| Principal | Do nascimento até o fim da vida |
| Quarto | Tende a ganhar maior expressão a partir de aproximadamente 55–60 anos |

A redação-base da nota de apresentação é:

«As faixas etárias apresentadas são referências aproximadas baseadas na metodologia numerológica adotada. Elas ajudam a contextualizar os possíveis períodos de maior expressão dos desafios, mas não representam limites rígidos ou transições obrigatórias. Cada pessoa vivencia esses aprendizados de maneira particular, e diferentes desafios podem se manifestar simultaneamente ao longo da vida.»

### O que essas faixas são

1. As idades são referências aproximadas.
2. Não representam limites rígidos nem transições obrigatórias.
3. Não determinam quando um desafio começa ou termina matematicamente.
4. Não significam que um desafio desaparece quando outro ganha expressão.
5. Os quatro resultados permanecem presentes no mapa.
6. Pode existir sobreposição entre as influências.
7. O desafio principal permanece associado à vida inteira.
8. O quarto desafio é descrito como aquele que tende a ganhar maior expressão por volta dos 55–60 anos.
9. As referências servem para contextualização, identificação e autorreflexão.
10. A experiência individual pode não corresponder exatamente às faixas apresentadas.

A faixa do segundo desafio é síntese interpretativa das referências registradas na pesquisa. Não é fronteira cronológica expressa por Decoz. A referência do quarto indica maior expressão. Não é início matemático nem exclusividade.

A pesquisa registra o primeiro como influência do nascimento até aproximadamente 30–35 anos, o principal durante toda a vida, e o quarto como mais fortemente sentido por volta dos 55–60 anos nas páginas atuais. Também registra durações fluidas, que podem variar e se sobrepor. Outras peças do mesmo autor divergem no segundo e, no quarto, citam cerca de 45 anos ou cerca de 60. Essa divergência fica no registro. A apresentação adotada é a tabela desta decisão, com os limites desta seção.

### O que a apresentação não diz

Não se usa «desafio vigente», «desafio atual» nem «desafio dominante em determinada idade». Não se afirma início exato do segundo, fim exato do primeiro nem início exato do quarto. Não se cria uma sequência de períodos exclusivos.

Não há seleção automática por idade, por aniversário, por ano civil, por 29 de fevereiro, por hora ou por fuso. A decisão 0024 continua proibindo determinar um desafio vigente.

As faixas de Machado e da ABRAN não entram. Essa comparação tem três desafios e outra estrutura. As idades dos Ciclos de Vida e as dos Pináculos também não entram.

As faixas são texto geral de apresentação. São as mesmas para qualquer data aceita. Não são resultado da conta e não entram na trilha.

## O que permanece em aberto

A redação dos verbetes de 0 a 8. Esta decisão não aprova texto de número. A apresentação dos Ciclos de Vida continua a da decisão [0021](0021-ciclos-de-vida.md). O Pináculo vigente continua fora, pela decisão [0025](0025-temporalidade-dos-pinaculos.md).

## Consequências

A seção de apresentação dos Desafios na especificação passa a incluir as quatro referências, a nota e a distinção entre referência interpretativa e transição matemática. P13, na conta, não é reaberta. P18 não recebe verbete por esta decisão.

A decisão 0023 permanece integralmente válida. A decisão 0024 permanece válida na proibição de determinar automaticamente o desafio vigente. A decisão 0029 permanece: não há texto de desafio vigente, e aprovação editorial não altera fórmula.

Esta decisão não libera o motor, não implementa cálculo e não muda `METHODOLOGY_STATUS`.

## Fora desta decisão

Alterar D1, D2, D3 ou D4. Guardar idade de desafio na trilha. Criar função que escolha um desafio por idade. Reescrever as decisões 0023 e 0024. Marcar a decisão 0024 como substituída. Aprovar verbetes. A implementação no motor.
