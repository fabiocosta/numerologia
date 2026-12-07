# Fundamentos do nome

Status: **parcialmente aceito em 2026-12-06**. O motor permanece `pending`.

Aceito, nas ADRs [0008](../decisions/0008-nome-de-nascimento.md), [0009](../decisions/0009-classificacao-do-y.md) e [0010](../decisions/0010-w-e-resultado-vazio.md):

- O nome completo de nascimento é a referência do Mapa.
- O original e a versão normalizada são preservados.
- Y vale 7. Cada ocorrência é classificada pela pessoa, pela função fonética, antes de Alma e Personalidade. Não há automação nem IA.
- A Expressão soma todas as letras, qualquer que seja a classe do Y.
- No MVP, W é consoante.
- Alma sem vogal, ou Personalidade sem consoante, fica vazia. Nenhum número é inventado.

Aceito em seguida, nas ADRs [0012](../decisions/0012-normalizacao-do-nome.md) e [0013](../decisions/0013-tabela-pitagorica.md): a normalização NFD, a recusa do que não vira `A–Z`, a tabela A–Z e W = 5. W continua consoante.

Ainda sem aprovação neste arquivo histórico: nada do inventário. A, E, I, O e U e a política `mestre-11-22-33` foram aceitos nas ADRs [0015](../decisions/0015-inventario-de-vogais.md) e [0016](../decisions/0016-reducao-expressao-alma-personalidade.md). A regra ortográfica automática do Y, mais abaixo, não foi adotada.

A tabela letra-número e o procedimento Unicode estão em [LETTER_MAPPING.md](LETTER_MAPPING.md). A redução está em [REDUCTION_RULES_PROPOSAL.md](REDUCTION_RULES_PROPOSAL.md). Os casos numerados estão em [TEST_CASES.md](TEST_CASES.md).

O caso de referência é o nome **Fabio Santos Costa**, nascido em **22/01/1987**. A data não entra nos números do nome. Ela só aparece quando a redução precisa de um exemplo auditável.

## O que a leitura da especificação deixa em aberto

P1 mistura duas decisões diferentes: qual nome é a fonte, e como esse texto é normalizado. P2 decide o valor de cada letra. P3 decide quais letras entram na Alma e na Personalidade. Uma vogal acentuada depende das duas: o valor vem do desdobramento da letra, e a classe vem da letra base.

O idioma da interface não pode escolher a conta. Português, espanhol e inglês são línguas do produto. A mesma grafia tem de produzir o mesmo número nos três idiomas. Uma regra “conforme o idioma da tela” quebraria o motor determinístico já aceito.

## 1. Nome completo utilizado no cálculo

Questão metodológica. Qual cadeia de caracteres alimenta Expressão, Alma e Personalidade?

Alternativas conhecidas.

| Alternativa | Prática publicada | Vantagem | Limitação |
| --- | --- | --- | --- |
| Nome integral do registro de nascimento | Corrente pitagórica moderna mais citada, inclusive Decoz: nome completo de nascimento | Há um documento de referência. Inclui todos os sobrenomes | A pessoa pode não usar mais esse nome. O registro pode divergir da grafia familiar |
| Nome civil atual | Alguns leitores tratam o nome vigente como influência ativa | Acompanha mudança por casamento, adoção ou retificação | Há mais de um “nome atual” ao longo da vida. O mapa deixa de ser reproduzível se a fonte não for guardada |
| Nome social ou de uso | Apelido, nome escolhido, nome com que a pessoa se apresenta | Fala da identidade presente | Não é único. Muda o resultado sem uma fronteira clara |
| Os dois, em leituras separadas | Decoz calcula o nome de nascimento como número principal e o nome de apresentação como número menor | Não apaga uma fonte para usar a outra | Dobra interpretação e exige P18 para dois conjuntos de chaves |

Decisão aceita em [0008](../decisions/0008-nome-de-nascimento.md). Expressão, Alma e Personalidade usam o nome integral do registro de nascimento. Nome civil posterior e nome social não substituem essa fonte.

O que está escrito nesse nome entra na conta, inclusive partículas e sobrenomes. Não há lista automática que apague `de`, `del`, `Jr` ou `Filho`. Espaço, hífen e apóstrofo permitidos não têm valor; o ponto de `Jr.` não é separador e recusa a entrada. Ver [0012](../decisions/0012-normalizacao-do-nome.md).

Impacto. No caso de referência, retirar o sobrenome Costa muda os três totais antes da redução final: Expressão 53 passa a 40, Alma 30 passa a 23, Personalidade 23 passa a 17. A partícula `de`, se existir na fonte, também entra. Em `Fabio de Santos Costa` a Expressão final continua 8, mas a Alma passa de 3 para 8 e a Personalidade de 5 para 9. O detalhe está em TC-SURNAME e TC-PARTICLE.

Casos de teste. TC-REF-NAME, TC-SURNAME, TC-PARTICLE.

## 2. Preservação do nome original

Questão metodológica. O relatório mostra e guarda o que a pessoa digitou, a forma normalizada, ou as duas?

A decisão já aceita exige que o nome usado no cálculo seja guardado normalizado, para o resultado poder ser refeito. Ela não diz que o original seja descartado. P1 ainda pergunta se o relatório exibe os dois. P19 ainda escolhe a trilha de auditoria.

Alternativas.

| Alternativa | Vantagem | Limitação |
| --- | --- | --- |
| Guardar só o original | A grafia familiar permanece | Sem a forma normalizada, outro implementador pode normalizar de outro jeito |
| Guardar só o normalizado | A conta é reproduzível | Some o acento, o hífen e a diferença entre `Fábio` e `Fabio` |
| Guardar os dois, e calcular só o normalizado | A pessoa vê o próprio nome. A conta tem uma entrada única | O relatório precisa deixar claro qual dos dois foi calculado |

Decisão aceita em [0008](../decisions/0008-nome-de-nascimento.md). As duas cadeias são preservadas. O cálculo usa a versão normalizada definida na ADR [0012](../decisions/0012-normalizacao-do-nome.md). O conteúdo do snapshot, inclusive somas intermediárias e a raiz não aplicada, está aceito em P19 e nas ADRs [0011](../decisions/0011-reducao-por-indicador.md) e [0016](../decisions/0016-reducao-expressao-alma-personalidade.md).

Impacto. Nenhum número muda por guardar o original. O que muda é a capacidade de explicar o número.

Casos de teste. TC-REF-NAME, TC-FOLD, TC-SPACE.

## 3. Normalização Unicode

Questão metodológica. `Fábio`, `Fábio` (a + acento combinante) e `FABIO` são a mesma entrada de cálculo?

Alternativas.

| Alternativa | Vantagem | Limitação |
| --- | --- | --- |
| Não normalizar. Só aceitar A–Z já digitado assim | Implementação curta | A mesma letra acentuada tem mais de um código Unicode. O resultado depende de como o teclado gravou o acento |
| NFC, forma composta | Estável para texto já composto | O acento combinante continua diferente do acento pré-composto se o passo seguinte não decompor |
| NFD, remover marcas não espaçadoras, depois maiúsculas | `Á`, `á` e `a` + acento agudo combinante viram `A` | Letras que não decompõem numa base A–Z, como `Ø`, continuam de fora. É o comportamento desejado, e precisa de erro explícito |

Proposta para aprovação. O procedimento determinístico é o de [LETTER_MAPPING.md](LETTER_MAPPING.md): guardar o original; calcular sobre NFD, sem marcas `Mn`, em maiúsculas. O idioma da interface não entra nesse procedimento.

Impacto. `Fabio` e `Fábio` têm a mesma soma, 53, porque `Á` desdobra em `A`. O caso de referência não contém acento. A igualdade precisa do caso TC-FOLD, senão a regra fica sem teste.

Casos de teste. TC-FOLD, TC-CEDILLA, TC-TILDE, TC-NONLATIN.

## 4. Remoção de acentos

Questão metodológica. O acento tem valor próprio, a letra base herda o valor pitagórico, ou a letra acentuada é ignorada?

Alternativas conhecidas.

| Alternativa | Vantagem | Limitação |
| --- | --- | --- |
| Dobrar para a letra base | Prática mais comum em calculadoras pitagóricas latinas. `José` calcula como `Jose`. A tabela histórica não tem acento | Apaga uma distinção ortográfica. Em português e espanhol essa distinção é real na escrita, embora a tabela A–Z não a numere |
| Ignorar a letra acentuada | Não atribui um valor inventado | Apaga a letra. Em `Fábio Santos Costa`, a Expressão deixa de ser 8 e passa a ser 7, e a Alma deixa de ser 3 |
| Dar um número novo a cada acento | Preserva a diferença visual | Não existe na tabela pitagórica. Seria outro sistema |

Não há, na tabela pitagórica publicada, um valor separado para agudo, til, cedilha ou trema. Tratar `ñ` como letra distinta e mesmo assim dar a ela o valor de `N` produz o mesmo número que o desdobramento. A trilha de auditoria é que muda: a letra exibida seria `Ñ` ou `N`.

Proposta para aprovação. Remover o diacrítico e usar a letra base. Não descartar a letra. Não inventar valor para o sinal. Cedilha e til seguem a mesma regra: `Ç` vira `C`, `Ñ` vira `N`.

Impacto. No caso de referência, sem acento, a soma não se move. Em `Fábio Santos Costa`, dobrar mantém Expressão 53 → 8 e Alma 30 → 3. Descartar `Á` produz Expressão 52 → 7 e Alma 29. Esse 29 ainda depende da redução: pode permanecer 11 ou seguir para 2. São três resultados possíveis de Alma, e a escolha do acento precisa ser aprovada antes da escolha do mestre.

Casos de teste. TC-FOLD, TC-DROP, TC-CEDILLA, TC-TILDE.

## 5. Tratamento de espaços

Questão metodológica. O espaço separa palavras, vale zero, ou é um erro?

A tabela pitagórica não tem valor para espaço. As alternativas reais são outras.

| Alternativa | Vantagem | Limitação |
| --- | --- | --- |
| Remover espaços e somar todas as letras | A Expressão não depende de quantos espaços foram digitados | Perde a fronteira da palavra. Isso importa se a redução for feita nome a nome |
| Colapsar espaços e guardar as palavras | A soma das letras permanece a mesma, e a fronteira fica disponível | Exige que a política de redução diga se a fronteira é usada |
| Recusar mais de um espaço, ou espaço nas pontas | Obriga uma digitação “limpa” | O mesmo nome falha por um espaço a mais. A diferença não é metodológica |

Proposta para aprovação. Espaços não têm valor. Eles separam palavras. Espaços repetidos e nas pontas não criam palavra vazia. A soma de todas as letras de `Fabio Santos Costa` é 53, com um espaço ou com vários. A lista de palavras permanece `FABIO`, `SANTOS`, `COSTA`, porque a redução por palavra ainda não foi escolhida.

Impacto. No caso de referência, a Expressão final é 8 tanto pela soma única 53 quanto pela soma das palavras já reduzidas 6 + 7 + 4 = 17. Os intermediários 53 e 17 são diferentes. O resultado apresentado só muda se uma dessas somas for um 11, 22 ou 33 e a outra não. Este nome não produz esse desencontro. O desencontro está descrito na proposta de redução, com uma ilustração numérica, para não fingir que o caso de referência o mostra.

Casos de teste. TC-SPACE, TC-AGG, TC-MASTER-BOUNDARY.

## 6. Hífens e apóstrofos

Questão metodológica. `Ana-Maria` e `O'Connor` contribuem com o sinal, ou só com as letras?

Alternativas conhecidas.

| Alternativa | Vantagem | Limitação |
| --- | --- | --- |
| Ignorar hífen e apóstrofo, como se não existissem | É a prática mais comum. A tabela não os numera | Some a fronteira interna do nome |
| Tratar os dois como separadores de palavra, sem valor | A soma das letras é a mesma da alternativa anterior. A fronteira fica disponível para redução por palavra | Muda o intermediário só quando a política reduz por palavra e um dos lados cai num mestre |
| Atribuir um número ao sinal | Não há base na tabela pitagórica | Inventa valor |

Sinais cobertos pela proposta: hífen comum, hífen tipográfico, meia-risca, travessão, apóstrofo reto, apóstrofo curvo e acento agudo usado como apóstrofo.

Proposta para aprovação. Hífen e apóstrofo não recebem número. Separam palavras, do mesmo modo que o espaço. `Ana-Maria` tem as mesmas letras que `Ana Maria`. `SILVA-SANTOS` entra inteiro se estiver na fonte. Partículas não são apagadas por uma lista: `de`, `da`, `del` e `van` contam pelas suas letras quando foram escritas na fonte.

Impacto. `Ana-Maria` soma 31 pelas letras e também 7 + 24 pelas palavras. A Alma das letras é 13. A palavra `MARIA` sozinha tem vogais 11. Esse 11 só aparece se a redução olhar a palavra. A soma final das vogais, 2 + 11 = 13, segue para 4, igual à soma única. O caso mostra o intermediário. Não mostra, sozinho, um resultado final diferente.

Casos de teste. TC-HYPHEN, TC-APOS, TC-PARTICLE.

## 7. Caracteres especiais

Questão metodológica. O que fazer com dígito, emoji, pontuação que não separa nome, e letra que não vira A–Z?

Alternativas.

| Alternativa | Vantagem | Limitação |
| --- | --- | --- |
| Ignorar tudo o que não for A–Z | A conta sempre sai | Apaga letra sem avisar. `Fábio` sem o `Á` já muda o resultado |
| Transliterar por aproximação (`Ø` → `O`, `ß` → `SS`, cirílico ou kana → latim) | Aceita mais nomes | A transliteração não é única. Dois implementadores produzem números diferentes |
| Recusar a entrada e pedir a grafia latina que será calculada | O número não muda em silêncio. Combina com o motor determinístico | A pessoa precisa confirmar a grafia. Nomes em outros alfabetos não têm cálculo automático |

Proposta para aprovação. Separadores aprovados não têm valor. Qualquer outro caractere que sobreviva à remoção de diacríticos e não seja A–Z torna o cálculo impossível, com erro visível. Não há transliteração automática. Dígito não vale o próprio valor e também não é apagado: `Fabio2` não é calculado.

Letras latinas que não decompõem numa base A–Z, como `Ø`, `Ł`, `Æ` e `Œ`, caem nesta recusa. Não são necessárias para a ortografia cotidiana de português, espanhol e inglês, e uma expansão silenciosa (`Æ` → `AE`) mudaria a quantidade de letras.

Impacto. O caso de referência não contém esses caracteres. O efeito de apagar em vez de recusar está em TC-DROP: descartar uma letra acentuada muda Expressão, Alma e, quando a letra é consoante, Personalidade.

Casos de teste. TC-DIGIT, TC-NONLATIN, TC-EMPTY, TC-DROP.

## 8. Tabela pitagórica

Questão metodológica. Qual correspondência letra-número a família `pythagorean` usa?

A tabela repetida 1–9 sobre A–Z é o núcleo publicado desse sistema. A tabela caldeia é outra família: não usa o 9 do mesmo modo e não cabe neste identificador. Detalhe, valores e exclusões estão em [LETTER_MAPPING.md](LETTER_MAPPING.md).

Decisão aceita em [0013](../decisions/0013-tabela-pitagorica.md). A tabela é a pitagórica A–Z daquele arquivo. `Y` vale 7 em qualquer classe. A classe não altera o valor. W vale 5.

Impacto. `Fabio Santos Costa` soma 53 nas letras. Com o inventário aceito na ADR [0015](../decisions/0015-inventario-de-vogais.md), as vogais somam 30 e as consoantes somam 23.

Casos de teste. TC-REF-NAME, TC-TABLE.

## 9. Vogais e consoantes

Questão metodológica. Quais letras entram na Alma, e quais entram na Personalidade?

Alternativas.

| Alternativa | Vantagem | Limitação |
| --- | --- | --- |
| Vogais fixas A, E, I, O, U. O resto é consoante, inclusive Y | Regra curta e estável | Em inglês, `Lynn` pode ficar sem vogal |
| As cinco vogais, e Y decidido à parte | É a divisão usada pela corrente pitagórica moderna | A regra do Y precisa ser determinística |
| Classificar pela fonética de cada idioma, caso a caso | Acompanha a pronúncia | Não é reproduzível. O idioma da tela passaria a mudar a conta |

A Expressão usa todas as letras. Ela não depende desta classificação. Alma e Personalidade dependem. Uma letra não pode ir para as duas, nem ficar de fora das duas, salvo se o cálculo for recusado.

Nome sem vogal reconhecida, ou sem consoante reconhecida, é uma borda de P3. Não convém transformar o vazio em 9: esse número já tem letra e significado na tabela. Também não convém inventar uma vogal.

Decisão aceita em [0010](../decisions/0010-w-e-resultado-vazio.md). Se não houver vogal, a Alma é vazia. Se não houver consoante, a Personalidade é vazia. O vazio não vira 0 nem 9. A Expressão continua podendo ser calculada, porque usa todas as letras. O texto desse vazio espera P18.

Aceito em seguida, nas ADRs [0015](../decisions/0015-inventario-de-vogais.md) e [0016](../decisions/0016-reducao-expressao-alma-personalidade.md). A, E, I, O e U são vogais. As outras letras A–Z são consoantes, fora o Y. A classe é ortográfica. A limitação do W permanece na ADR 0010. Expressão, Alma e Personalidade preservam 11, 22 e 33.

Impacto. No caso de referência não há Y nem vogal vazia. Alma 30 e Personalidade 23 usam só A, E, I, O, U e as consoantes restantes. `Á` dobrada para `A` continua vogal. Se `Á` fosse descartada, a Alma perderia 1.

Casos de teste. TC-REF-NAME, TC-FOLD, TC-EMPTY-VOWEL.

## 10. Tratamento da letra Y

Questão metodológica. Y entra na Alma, na Personalidade, ou ora numa ora noutra?

O valor proposto é sempre 7. A dúvida é só a classe. Três escolas publicadas:

| Escola | Regra | Vantagem | Limitação |
| --- | --- | --- | --- |
| Y sempre consoante | Citada em Balliett (1917) e usada por calculadoras atuais que declaram essa convenção | Determinística. Não consulta pronúncia | `Mary`: Alma 1 e Personalidade 20. `Lynn`: Alma vazia |
| Y sempre vogal | Corrente atribuída a Lynn Buess | Determinística | `Yolanda`: o Y inicial, som de consoante, entra na Alma. Alma 15 em vez de 8 |
| Y conforme a grafia da palavra | Operacionalização determinística da regra contextual associada a Decoz | A mesma grafia dá o mesmo número em pt, es e en. Não pede um operador humano | Aproxima a pronúncia. Não é a pronúncia. Há nomes em que a aproximação erra |

Regra ortográfica proposta, aplicada dentro de cada palavra, depois do desdobramento:

- Y é consoante se a letra anterior é A, E, I, O ou U.
- Y é consoante se é a primeira letra da palavra e a seguinte é A, E, I, O ou U.
- Nos outros casos, Y é vogal. Isso inclui Y entre consoantes, Y no fim depois de consoante, e Y sozinho.

`Mary`: Y depois de R, vogal. Alma 8, Personalidade 13, Expressão 21.
`Yolanda`: Y inicial antes de O, consoante. Alma 8, Personalidade 19, Expressão 27.
`Lynn`: Y vogal. Alma 7. Se Y fosse sempre consoante, a Alma ficaria vazia e a Personalidade seria 20.

Decisão aceita em [0009](../decisions/0009-classificacao-do-y.md). O valor é 7. A classe segue a função fonética daquele Y na pronúncia do nome. Cada ocorrência pode ter uma classe própria. A pessoa confirma cada uma antes de Alma e Personalidade serem finalizadas. A escolha fica no snapshot. Não há regra ortográfica automática e a IA não classifica letras. A Expressão soma todas as letras mesmo assim.

A regra ortográfica descrita acima não foi adotada. Os exemplos `Mary`, `Yolanda` e `Lynn` continuam úteis para mostrar que classes diferentes mudam Alma e Personalidade. Eles não são o resultado automático do produto. O caso `Fabio Santos Costa` não contém Y e não testa esta decisão.

Casos de teste. TC-Y-MARY, TC-Y-YOLANDA, TC-Y-LYNN, TC-EMPTY-VOWEL.

## 11. Nomes em português, espanhol e inglês

Questão metodológica. A regra muda conforme o idioma do nome ou conforme o idioma da interface?

O que é ortografia, não uma segunda tabela:

| Escrita | Proposta | Efeito numérico |
| --- | --- | --- |
| Acentos de pt, es e en | Dobrar para a base | `Fábio` = `Fabio` |
| `Ç` | Base `C`, valor 3 | Some se a letra for descartada |
| `Ñ` | Base `N`, valor 5 | Some se a letra for descartada |
| Dois sobrenomes, usuais em pt e es | Contar os dois, se estiverem na fonte | `Costa` muda os três números do caso de referência |
| Partículas `de`, `del`, `da`, `dos`, `van` | Contar as letras se estiverem na fonte | Não há lista de partículas invisíveis |
| Y em qualquer idioma | Valor 7 aceito. Classe confirmada pela pessoa, por ocorrência. Sem automação | Muda Alma e Personalidade. Não muda o conjunto de letras da Expressão |
| Nome em escrita não latina | Não transliterar | O cálculo não começa |

Uma regra diferente por idioma da tela faria o mesmo nome mudar ao trocar de português para espanhol. Isso contradiz o motor determinístico. Se no futuro existir regra por língua do nome, a língua tem de ser um dado gravado junto da fonte, não o idioma da interface. Essa porta não faz parte desta proposta.

Proposta para aprovação. Uma só pipeline para os três idiomas, a deste arquivo e a de [LETTER_MAPPING.md](LETTER_MAPPING.md).

Impacto. O caso de referência, sem acento e sem Y, não distingue idioma. `Fábio`, `Conceição` e `Muñoz` distinguem desdobramento de descarte. `Mary`, `Yolanda` e `Lynn` distinguem a classe do Y.

Casos de teste. TC-FOLD, TC-CEDILLA, TC-TILDE, TC-Y-MARY, TC-Y-YOLANDA, TC-Y-LYNN, TC-NONLATIN, TC-SURNAME.

## O que esta proposta não fecha

- O inventário de vogais e consoantes foi aceito na ADR [0015](../decisions/0015-inventario-de-vogais.md).
- A política de redução de Expressão, Alma e Personalidade foi aceita na ADR [0016](../decisions/0016-reducao-expressao-alma-personalidade.md). A soma integral do nome, sem redução por palavra, já estava em [0011](../decisions/0011-reducao-por-indicador.md). Os outros indicadores continuam sem política.
- Caminho de Vida, pináculos, desafios, ano pessoal e mês pessoal.
- O texto de interpretação, inclusive o que dizer de uma Alma vazia.
- O esquema de versão, P20.

## Checklist

Aceitas em 2026-12-06:

1. A fonte de Expressão, Alma e Personalidade é o nome integral do registro de nascimento.
2. Original e normalizado são guardados.
3. Y vale 7 e a classe de cada ocorrência é confirmada pela pessoa.
4. A Expressão soma todas as letras, sem depender dessa classe.
5. No MVP, W é consoante.
6. Alma ou Personalidade sem letra fica vazia, sem número artificial.
7. Normalização NFD, sem marcas, maiúsculas sem expansão, e recusa do que não é `A–Z` nem separador permitido.
8. Tabela pitagórica A–Z, com W = 5.

Aceitas em 2026-12-06, nas ADRs 0015 e 0016:

9. A, E, I, O e U são vogais. As demais letras A–Z são consoantes, fora o Y já regulado e o W já consoante.
10. Expressão, Alma e Personalidade preservam 11, 22 e 33 sobre a soma integral.
