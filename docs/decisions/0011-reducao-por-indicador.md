# 0011. Redução por indicador e soma integral do nome

- Status: Aceita
- Data: 2026-12-06

## Contexto

P4 perguntava se uma mesma preservação de mestres valeria para todas as somas. Uma proposta anterior recomendava reduzir cada palavra e só então somar. Essa fronteira não foi aprovada. O motor não passa a `approved` por esta decisão.

## Decisão

11, 22 e 33 podem ser preservados somente quando a política daquele indicador permitir. Não há preservação automática em todas as etapas.

Cada indicador declara a própria política de redução. Não ficam decididas, nesta data, as políticas de Caminho de Vida, Expressão, Alma, Personalidade, Pináculos, Desafios nem ciclos.

Em nome com mais de uma palavra, e em nome composto, todas as letras são somadas antes da redução. Não há redução independente por palavra. A Expressão, a Alma e a Personalidade usam essa soma integral. A classe do Y não muda o conjunto de letras da Expressão.

O snapshot do cálculo guarda:

- nome original e nome normalizado
- a classe confirmada de cada Y, quando houver
- a soma original
- as etapas intermediárias
- o resultado reduzido
- o número mestre preservado, quando a política do indicador o preservar
- a versão da metodologia

## Consequências

P19 fica resolvida quanto ao conteúdo metodológico do snapshot. O formato físico das colunas espera a persistência. P20, o esquema da versão, continua pendente: a versão é obrigatória, e o formato ainda não foi escolhido.

A soma por palavra permanece apenas como contraste recusado. Um teste futuro deve falhar se o resultado do nome for a soma de reduções palavra a palavra.

Preservar um mestre numa etapa posterior, ou reduzi-lo antes de outra conta, só acontece se a política daquele indicador disser isso. Nenhuma dessas políticas foi escrita.

Esta decisão não libera o motor.
