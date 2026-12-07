# 0015. Inventário de vogais e classificação ortográfica

- Status: Aceita
- Data: 2026-12-06

## Contexto

P3 já tinha o Y e o W. Faltava o inventário das outras letras. A aprovação humana dos dez itens de `VOWEL_INVENTORY_AND_NAME_REDUCTION_PROPOSAL.md` fechou essa lista. O motor não passa a `approved` por esta decisão.

## Decisão

Depois da normalização, a classe é ortográfica e letra por letra.

- A, E, I, O e U são vogais.
- A letra acentuada herda a classe da base. `Á` é vogal. `Ç` é consoante. `Ñ` é consoante. `Ü` é vogal.
- B, C, D, F, G, H, J, K, L, M, N, P, Q, R, S, T, V, X e Z são consoantes.
- W permanece consoante no MVP e vale 5, como nas decisões [0010](0010-w-e-resultado-vazio.md) e [0013](0013-tabela-pitagorica.md).
- Y permanece fora da lista automática. Vale 7. A classe de cada ocorrência segue a função fonética e é confirmada pela pessoa, como na decisão [0009](0009-classificacao-do-y.md).

Não há regra fonética adicional. H mudo, U de QU ou GU, ditongo, vogal nasal e dígrafo continuam letra por letra. Um W que soe como vogal continua consoante.

Cada letra A–Z de um nome já classificado entra na Alma ou na Personalidade, e só numa das duas. A Expressão recebe todas. Com Alma e Personalidade fechadas, a soma original das vogais mais a soma original das consoantes é a soma original da Expressão. Se um lado está vazio, o outro tem a mesma soma original da Expressão. O vazio não é gravado como zero.

Enquanto faltar a classe de algum Y, Alma e Personalidade ficam incompletas. Incompleto não é vazio. A Expressão não espera essa confirmação.

## Consequências

P3 fica resolvida. P8 e P9 passam a saber quais letras somam. A política de redução desses indicadores está na decisão [0016](0016-reducao-expressao-alma-personalidade.md).

A limitação do W, já escrita na decisão 0010, permanece. Reabrir W exige outra decisão.

Esta decisão não libera o motor.
