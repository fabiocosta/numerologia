# Proposta — normalização e tabela pitagórica

Status: **aceita em 2026-12-06**, com as condições registradas nas ADRs [0012](../decisions/0012-normalizacao-do-nome.md) e [0013](../decisions/0013-tabela-pitagorica.md). O corpo abaixo permanece como análise. Onde ele sugeria apagar em silêncio um caractere de formato, isso não foi aprovado: o que não é `A–Z` nem separador permitido é recusado.

P1 e P2 ficaram resolvidas. O motor permanece `pending`. Nenhum cálculo foi implementado.

Este pacote não reabre o que já está aceito e não fecha o que continua de fora.

Já aceito, e apenas repetido aqui para o pipeline não contradizer:

- Nome completo de nascimento, com partículas. [0008](../decisions/0008-nome-de-nascimento.md).
- Nome original e versão normalizada, os dois guardados. [0008](../decisions/0008-nome-de-nascimento.md).
- Y = 7. Classe fonética confirmada pela pessoa, por ocorrência, sem automação e sem IA. [0009](../decisions/0009-classificacao-do-y.md).
- W é consoante no MVP. [0010](../decisions/0010-w-e-resultado-vazio.md). O valor 5 foi aceito nesta rodada, na ADR [0013](../decisions/0013-tabela-pitagorica.md).
- Soma integral do nome, sem redução por palavra. [0011](../decisions/0011-reducao-por-indicador.md).

Ainda pendente mesmo se esta proposta for aceita:

- Quais letras, além de W e do Y confirmado, são vogais. A tabela dá valor. Não dá classe.
- A política de redução de cada indicador.
- Data, Caminho de Vida e os demais itens P5 a P18 e P20.

## O que se submete à aprovação

1. A versão de cálculo passa por normalização Unicode NFD.
2. Marcas diacríticas da categoria Unicode `Mn` são removidas.
3. O que resta é convertido a maiúsculas pela conversão padrão do Unicode, não pela língua da interface.
4. O nome original permanece intacto, inclusive acentos e caixa.
5. Espaços, hífens e apóstrofos separam palavras e não têm valor.
6. Toda partícula escrita no nome de nascimento entra pelas suas letras. Não há lista que a apague.
7. Depois disso, só letras `A–Z` seguem para a tabela.
8. Qualquer outro caractere recusa o cálculo. Não há transliteração automática.
9. A tabela pitagórica tradicional A–Z abaixo passa a ser a tabela de P2.
10. Y permanece 7, com a classificação já aceita.
11. W passa a valer 5 e continua consoante no MVP.

## Pipeline proposto

A cadeia original não entra neste pipeline. Ela é copiada antes de qualquer transformação.

1. Aplicar NFD.
2. Remover caracteres `Mn`.
3. Converter a maiúsculas pela regra padrão do Unicode, com a ressalva da incompatibilidade abaixo.
4. Separar palavras por espaço da categoria `Zs` (inclui o espaço inseparável), pelos hífens `U+002D`, `U+2010`, `U+2011`, `U+2013` e `U+2014`, e pelos apóstrofos `U+0027`, `U+2019`, `U+2018` e `U+02BC`.
5. Descartar palavra vazia, gerada por separador repetido ou nas pontas.
6. Se sobrar caractere que não seja `A–Z`, recusar o cálculo e indicar o caractere. Não substituir por outro.

NFD, e não NFKD. A forma de compatibilidade transformaria, entre outros, a letra larga `Ａ` em `A` e o número romano `Ⅲ` em `III`. Isso seria transliteração automática e contraria o item 8.

A soma já aceita é integral. Separar `Ana-Maria` em duas palavras não muda o total em relação a `Ana Maria`. Muda a lista de palavras guardada na versão normalizada.

## Tabela proposta

É a grade já descrita em [LETTER_MAPPING.md](LETTER_MAPPING.md). Só Y = 7 está aceito hoje. Os outros vinte e cinco valores, e em especial W = 5, são o pedido novo.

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

A posição de W nessa grade é a 23.ª letra, e 23 cai em 5. O pedido 11 confirma esse valor e mantém a classe já aceita: consoante no MVP. W entra na Expressão e na Personalidade com 5. Não entra na Alma. A limitação galesa da ADR 0010 permanece: um W que soe como vogal continua consoante.

Y vale 7 nas três posições. A classe não muda o 7. Ela só decide se aquele 7 entra na Alma, na Personalidade, ou em qual das duas quando há mais de um Y.

A tabela caldeia não faz parte desta família.

## Português, espanhol e inglês

A mesma pipeline vale para os três idiomas da interface. A língua da tela não escolhe acento, partícula nem maiúscula.

| Escrita | Efeito na versão de cálculo | Valor |
| --- | --- | --- |
| á à â ã, é ê, í, ó ô õ, ú, e o acento combinante | A, E, I, O, U | 1, 5, 9, 6, 3 |
| ç | C | 3 |
| ñ | N | 5 |
| ü, inclusive no espanhol `güe` / `güi` | U | 3 |
| hífen de sobrenome composto | sem valor; as letras dos dois lados entram | — |
| de, da, do, dos, das, del, de la, van, von, y | as letras entram | conforme a tabela |
| ch, ll, rr | duas letras, não um dígrafo com valor próprio | C+H, L+L, R+R |
| Y, inclusive o `y` espanhol entre sobrenomes | vale 7 e exige confirmação da pessoa | 7 |

`Fábio` e `Fabio` produzem as mesmas letras `FABIO`. O original continua `Fábio` quando foi assim que a pessoa o deu. `Conceição` vira `CONCEICAO`. `Muñoz` vira `MUNOZ`. `Agüero` vira `AGUERO`.

`ñ` não ganha um número novo. Depois da remoção do til, é N = 5. O original preserva o `ñ`, então a trilha mostra as duas grafias.

O trema espanhol muda a pronúncia e não a quantidade de letras. `ü` é um U. Não vira `UE`.

O `y` de `García y López` é partícula e também é a letra Y. Entra na soma. Alma e Personalidade esperam a confirmação dessa ocorrência, como qualquer outro Y. A pipeline não decide se esse `y` é vogal.

`ll` em `Castillo` são duas letras L = 3. Não é uma letra só. O mesmo vale para `ch` e `rr`.

Partícula não é separador. `Fabio de Santos Costa` inclui D e E. Apagar `de` deixaria de ser o nome completo já aceito.

## Exceções de Unicode

Remover `Mn` depois de NFD cobre os diacríticos de português, espanhol e inglês, e também outros que decompõem numa base latina: anel em `å`, caron em `č`, ogonek em `ą`. A base segue para a tabela. Isso é consequência do item 2, não uma tabela extra.

Não decompõem e, por esta proposta, recusam o cálculo:

| Caractere | Por que não vira A–Z com NFD |
| --- | --- |
| `ø` `Ø` | letra própria, sem marca combinante |
| `ł` `Ł` | o corte não é marca `Mn` |
| `æ` `Æ`, `œ` `Œ` | ligadura sem decomposição NFD |
| `đ` `Đ`, `ħ`, `ŋ` | letras próprias |
| `Ａ` | letra larga; só NFKD a tornaria `A` |
| `Ⅲ` e outros números romanos tipográficos | só NFKD os expandiria |
| dígito, emoji, kana, han, cirílico | fora do alfabeto latino de 26 letras |

`ı` (i sem ponto), na conversão padrão, vira um único `I`. Não aumenta o número de letras. `İ` perde o ponto combinante na etapa `Mn` e também fica `I`.

## Incompatibilidades

### Maiúscula que aumenta letras

Os itens 3, 7 e 8 não convivem se a conversão a maiúsculas for a função padrão sem limite.

Verificado na conversão padrão do Unicode:

| Entrada | Depois de NFD e da remoção de `Mn` | Maiúscula padrão |
| --- | --- | --- |
| `ß` | `ß` | `SS` |
| `ﬁ` | `ﬁ` | `FI` |
| `ﬂ` | `ﬂ` | `FL` |

Duas letras no lugar de uma são transliteração silenciosa. O item 8 a proíbe. Se a maiúscula rodar antes da recusa, esses nomes seriam aceitos já alterados.

Fechamento necessário, ainda não aceito: um caractere cuja maiúscula não seja exatamente uma letra `A–Z` recusa o cálculo. `ß`, `ﬁ` e `ﬂ` recusam. Não viram `SS`, `FI` nem `FL`.

### Caracteres invisíveis

Hífen suave (`U+00AD`) e espaço de largura zero (`U+200B`) não são `Mn`, não são espaço `Zs` e não são `A–Z`. Pela letra da proposta, um nome colado com um deles seria recusado sem uma letra visível fora do lugar.

Fechamento necessário, ainda não aceito: remover a categoria `Cf` (formato) antes da checagem `A–Z`. Eles não são letras e removê-los não inventa letra. Não usar isso para transliterar.

### Ponto, vírgula e ponto médio

`John Smith Jr.` contém `.`. O ponto não está na lista de separadores. O cálculo seria recusado. O mesmo vale para vírgula e para o ponto médio catalão de `l·l`.

Esta proposta não transforma ponto em separador. Se a aprovação quiser aceitar `Jr.` sem obrigar a pessoa a apagar o ponto, isso é um item adicional: ponto sem valor, ao lado do apóstrofo. Não está nos onze itens.

### O que esta tabela não resolve

A tabela A–Z não escolheu, sozinha, a classe. A classe e a política de parada de Expressão, Alma e Personalidade foram aceitas depois, nas ADRs [0015](../decisions/0015-inventario-de-vogais.md) e [0016](../decisions/0016-reducao-expressao-alma-personalidade.md). O motor continua `pending`.

Aceitar W = 5 não muda a classe. Continua consoante.

## Casos de teste

Nenhum entra no motor enquanto `METHODOLOGY_STATUS` for `pending`. A tabela desta proposta foi aceita. A política de parada de Expressão, Alma e Personalidade foi aceita na ADR [0016](../decisions/0016-reducao-expressao-alma-personalidade.md).

### Já cobertos por decisão anterior

| Caso | Entrada | Esperado já aceito |
| --- | --- | --- |
| TC-KEEP | `Fábio Santos Costa` | O original fica `Fábio Santos Costa`. A versão de cálculo é outra cadeia |
| TC-PARTICLE | `Fabio de Santos Costa` | D e E de `de` entram. Nada apaga a partícula |
| TC-Y-PARTICLE | `García y López` | O `y` entra com valor 7. Alma e Personalidade esperam confirmação. Nenhuma regra automática classifica esse `y` |
| TC-W-CLASS | nome cuja única letra ambígua é W | W não entra na Alma |

### Normalização, se os itens 1 a 8 forem aceitos

| Caso | Entrada | Letras de cálculo |
| --- | --- | --- |
| TC-FOLD | `Fabio`, `Fábio`, `FABIO`, `Fa` + acento agudo combinante + `bio` | `FABIO` nas quatro. Os originais que diferem continuam diferentes |
| TC-CEDILLA | `Conceição` | `CONCEICAO` |
| TC-TILDE | `Muñoz` | `MUNOZ` |
| TC-DIAERESIS | `Agüero` | `AGUERO` |
| TC-SEP | `Ana Maria`, `Ana-Maria`, `Ana–Maria` | as mesmas letras `ANAMARIA`. Hífen e travessão valem zero |
| TC-APOS | `O'Connor`, `O’Connor` | `O` e `CONNOR`. Os dois apóstrofos valem zero |
| TC-NBSP | `Ana` + espaço inseparável + `Maria` | mesmas letras de `Ana Maria` |
| TC-DIGRAPH | `Castillo` | C, A, S, T, I, L, L. Dois L |
| TC-REFUSE | `ø`, `ł`, `æ`, `Ａ`, `Fabio2`, um nome em kana | recusa. Sem substituto |
| TC-EXPAND | `ß`, `ﬁ`, `ﬂ` | recusa, se o fechamento da maiúscula for aceito. Não `SS`, `FI` ou `FL` |
| TC-INVISIBLE | hífen suave ou espaço de largura zero no meio do nome | removidos antes da checagem, se esse fechamento for aceito. Não viram letra |

### Tabela, se os itens 9 e 11 forem aceitos

`Fabio Santos Costa`, sem Y. Soma original, ainda sem política de mestre:

| Palavra | Letras | Soma |
| --- | --- | --- |
| FABIO | F6 A1 B2 I9 O6 | 24 |
| SANTOS | S1 A1 N5 T2 O6 S1 | 16 |
| COSTA | C3 O6 S1 T2 A1 | 13 |
| Nome inteiro | | 53 |

A soma por palavra 6 + 7 + 4 = 17 não é o resultado. Isso já está recusado.

W isolado: a Expressão recebe 5, a Personalidade recebe 5, a Alma não recebe W. 5 já é um dígito. A política aceita não tem etapa de redução nesse caso.

Y isolado: a Expressão recebe 7 de qualquer classe. Alma recebe 7 só se a pessoa confirmar vogal. Personalidade recebe 7 só se confirmar consoante.

## Efeito no caso de referência

`Fabio Santos Costa` e `22/01/1987` não contêm diacrítico, Y, W nem caractere recusado. A normalização não muda as letras em relação à grafia já em maiúsculas. A data não entra nesta proposta.

Se a tabela for aceita, a soma original da Expressão desse nome é 53. O número apresentado depois da redução não fica decidido aqui.

## Checklist

Cada linha pode ser aceita ou recusada sem liberar o motor.

1. NFD, remoção de `Mn` e maiúsculas pela conversão padrão, independente do idioma da tela.
2. Original preservado, sem passar por esse pipeline.
3. Espaço `Zs`, hífens e apóstrofos listados acima, sem valor.
4. Partículas permanecem. Nenhuma lista as remove.
5. Só `A–Z` segue. O resto recusa. Sem NFKD e sem transliteração.
6. `ß`, `ﬁ` e `ﬂ` recusam, porque a maiúscula aumentaria letras.
7. Caracteres de formato `Cf` são removidos e não contam como letra.
8. A tabela A–Z desta página, com W = 5 e Y = 7.
9. W continua consoante no MVP.

Fora do checklist, de propósito: ponto de `Jr.`. O inventário e a política de Expressão, Alma e Personalidade foram aceitos nas ADRs 0015 e 0016.
