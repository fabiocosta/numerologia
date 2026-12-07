# 0013. Tabela pitagórica A–Z

- Status: Aceita
- Data: 2026-12-06

## Contexto

P2 tinha só o valor de Y. O valor de W estava em aberto. A classe de W no MVP já era consoante. O motor não passa a `approved` por esta decisão.

## O que já estava aceito

- Y = 7, em qualquer classe. [0009](0009-classificacao-do-y.md).
- W é consoante no MVP e não entra na Alma. [0010](0010-w-e-resultado-vazio.md).
- A Expressão soma todas as letras. [0009](0009-classificacao-do-y.md) e [0011](0011-reducao-por-indicador.md).

## Decisão nova

A tabela de P2 é a grade pitagórica tradicional:

| Valor | Letras |
| --- | --- |
| 1 | A, J, S |
| 2 | B, K, T |
| 3 | C, L, U |
| 4 | D, M, V |
| 5 | E, N, W |
| 6 | F, O, X |
| 7 | G, P, Y |
| 8 | H, Q, Z |
| 9 | I, R |

W vale 5. Continua consoante no MVP. A limitação de nomes em que W soa como vogal permanece a da ADR 0010.

## Consequências

P2 fica resolvida. A classe das outras letras não fica. A, E, I, O e U não foram declaradas vogais por esta tabela.

A política de redução de cada indicador continua pendente. A soma original das letras já pode ser conferida. O número apresentado depois da redução, não.

Esta decisão não libera o motor.
