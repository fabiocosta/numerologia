# Mapa de letras

Status: **aceito**. A grade está na ADR [0013](../decisions/0013-tabela-pitagorica.md). A normalização está na ADR [0012](../decisions/0012-normalizacao-do-nome.md). Y = 7 já estava na ADR [0009](../decisions/0009-classificacao-do-y.md). W consoante já estava na ADR [0010](../decisions/0010-w-e-resultado-vazio.md). O valor novo de W é 5.

Não está no motor. A metodologia inteira continua `pending`. A classe das letras está aceita na ADR [0015](../decisions/0015-inventario-de-vogais.md): A, E, I, O e U são vogais; as outras letras A–Z são consoantes, fora o Y confirmado pela pessoa.

Este arquivo descreve a correspondência e o tratamento de caracteres. A escolha do nome e a classe vogal/consoante estão em [NAME_RULES_PROPOSAL.md](NAME_RULES_PROPOSAL.md). Os casos estão em [TEST_CASES.md](TEST_CASES.md).

## Tabela pitagórica aceita

A família é `pythagorean`. A grade abaixo é a de P2. A tabela caldeia não entra aqui.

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

Maiúsculas e minúsculas têm o mesmo valor. Y vale 7 na Expressão, na Alma e na Personalidade. A classe do Y não altera esse valor. Ela só decide se o 7 entra na Alma, na Personalidade, ou, se as ocorrências divergirem, em qual das duas cada Y entra.

Prova de leitura no caso de referência. A soma original e o dígito final usam a tabela aceita e a política `mestre-11-22-33`. A, E, I, O e U são vogais.

| Palavra | Letras | Soma |
| --- | --- | --- |
| FABIO | F6 A1 B2 I9 O6 | 24 |
| SANTOS | S1 A1 N5 T2 O6 S1 | 16 |
| COSTA | C3 O6 S1 T2 A1 | 13 |
| Todas | | 53 |

Vogais A, E, I, O e U: A1 I9 O6 + A1 O6 + O6 A1 = 30. A Alma é 3.
Consoantes: F6 B2 + S1 N5 T2 S1 + C3 S1 T2 = 23. A Personalidade é 5.
A Expressão é 53 → 8. Nenhum desses compostos é 11, 22 ou 33.

## Pipeline aceito

A entrada de cálculo e a entrada de exibição são duas cadeias.

1. Guardar a cadeia original, sem corrigir acento nem caixa.
2. Aplicar a forma Unicode NFD.
3. Remover os caracteres da categoria Unicode `Mn` (marca não espaçadora).
4. Converter para maiúsculas pela conversão padrão do Unicode, sem seguir o idioma da interface. Se a maiúscula de um caractere não for exatamente uma letra `A–Z`, recusar. `ß` e `ﬁ` caem aqui.
5. Separar palavras pelos separadores da ADR 0012. Esses sinais não têm valor.
6. Em cada palavra, só podem restar letras `A–Z`.
7. Se restar outro caractere, o cálculo para com erro. Não há transliteração.

Separadores sem valor:

- espaço comum e espaços Unicode de separação
- hífen `-`, hífen não separável, meia-risca `–`, travessão `—`
- apóstrofo reto `'`, apóstrofo curvo `’` e acento agudo `´` quando usado como apóstrofo

Palavra vazia, produzida por separador repetido ou nas pontas, é descartada.

## O que o desdobramento cobre

NFD mais remoção de `Mn` transforma, entre outros:

| Grafia | Base | Valor |
| --- | --- | --- |
| Á, À, Â, Ã, Ä, á | A | 1 |
| É, Ê, é | E | 5 |
| Í, í | I | 9 |
| Ó, Ô, Õ, Ö, ó | O | 6 |
| Ú, Ü, ú | U | 3 |
| Ç, ç | C | 3 |
| Ñ, ñ | N | 5 |
| `a` + acento agudo combinante | A | 1 |

`Fábio` e `Fabio` seguem para a mesma sequência `FABIO`. `Conceição` segue para `CONCEICAO`. `Muñoz` segue para `MUNOZ`.

Cedilha e til não precisam de exceção manual se o passo for NFD + `Mn`. O teste tem de provar isso. Uma implementação que só consulte uma lista de letras pré-compostas falha no acento combinante.

## O que o desdobramento não cobre

Estas letras não viram uma única base `A–Z` por NFD. A decisão é recusar, não aproximar:

| Letra | Aproximação que esta proposta não faz |
| --- | --- |
| `Æ`, `Œ` | expandir para `AE` ou `OE` |
| `Ø` | trocar por `O` |
| `Ł` | trocar por `L` |
| `ß` | expandir para `SS` pela maiúscula |
| `ﬁ` | expandir para `FI` pela maiúscula |
| letra larga `Ａ` | converter por NFKD |
| `Ⅲ` | expandir para `III` por NFKD |
| letras de outros alfabetos | transliterar para latim |

Cada aproximação muda a quantidade de letras ou o valor. O cálculo recusa a entrada.

Dígitos, emoji e pontuação que não está na lista de separadores também recusam o cálculo. Um dígito não entra com o próprio valor: isso misturaria a data e o nome no mesmo mapa.

## Vogal da letra base

O valor é o da letra base, depois da normalização. `Ç` vale 3 porque a base é `C`. `Ñ` vale 5 porque a base é `N`. `Á` vale 1 e é vogal, porque a base é A. W é consoante. Y tem a classe confirmada pela pessoa. A decisão está na ADR [0015](../decisions/0015-inventario-de-vogais.md).

## Efeito de descartar em vez de dobrar

Estes números só valem se a tabela acima for a tabela usada. Servem para mostrar que descartar a letra não é um detalhe de exibição.

`Fábio Santos Costa`, descartando `Á` em vez de dobrar:

- FABIO perde A1 e fica F6 B2 I9 O6 = 23
- Expressão: 23 + 16 + 13 = 52
- Alma: perde o A1 de FABIO e fica 15 + 7 + 7 = 29
- Personalidade de FABIO não muda, porque `Á` seria vogal

`Conceição` dobrada soma 41. Sem `Ç` e sem `Ã`, a soma perde C3 e A1 e fica 37.

`Muñoz` dobrada soma 26. Sem `Ñ`, perde N5 e fica 21.

As somas 52, 29, 41, 37, 26 e 21 ainda passam pela redução aceita em [0016](../decisions/0016-reducao-expressao-alma-personalidade.md). Descartar `Á` é teste negativo: a Alma desse caminho é 29 → 11, com raiz 2 não aplicada. O caminho aceito dobra o acento e mantém a Alma 3 do caso de referência.

## Soma corrente

A tabela não autoriza parar no meio da palavra quando a soma passa por 11, 22 ou 33.

`YOLANDA`, com Y = 7: 7, 13, 16, 17, 22, 26, 27. A soma passa por 22 e termina em 27. Congelar no 22 produziria outro número e dependeria da ordem das letras. `CONCEICAO` também passa por 22 no meio e termina em 41. A proposta de redução recusa esse congelamento.

## Casos que travam este arquivo

TC-TABLE, TC-FOLD, TC-DROP, TC-CEDILLA, TC-TILDE, TC-DIGIT, TC-NONLATIN, TC-RUN.
