# Proposta — inventário de vogais e redução de Expressão, Alma e Personalidade

Status: **aceita em 2026-12-06**. Decisões [0015](../decisions/0015-inventario-de-vogais.md) e [0016](../decisions/0016-reducao-expressao-alma-personalidade.md). O motor permanece `pending`. Nenhum cálculo foi implementado. O status geral da metodologia não muda com este arquivo.

Os dez itens do checklist foram aprovados. O corpo abaixo permanece como análise. Onde ele comparava alternativas, a escolha aprovada é o inventário ortográfico e a política `mestre-11-22-33` nos três indicadores.

## O que já está fechado

Este arquivo não reabre:

- Nome integral de nascimento, original e normalizado. [0008](../decisions/0008-nome-de-nascimento.md), [0012](../decisions/0012-normalizacao-do-nome.md).
- Tabela A–Z. Y vale 7. W vale 5. [0009](../decisions/0009-classificacao-do-y.md), [0013](../decisions/0013-tabela-pitagorica.md).
- Y é vogal ou consoante pela função fonética daquela ocorrência. A pessoa confirma. Não há regra automática nem IA. A Expressão soma todos os Y mesmo assim. [0009](../decisions/0009-classificacao-do-y.md).
- No MVP, W é consoante. Sem vogal, a Alma é vazia. Sem consoante, a Personalidade é vazia. O vazio não vira número. [0010](../decisions/0010-w-e-resultado-vazio.md).
- 11, 22 e 33 só param se a política daquele indicador disser. O nome é somado por inteiro, sem redução por palavra e sem parada no meio da palavra. [0011](../decisions/0011-reducao-por-indicador.md).
- O snapshot guarda soma original, etapas, resultado reduzido, mestre quando a política preservar um, e versão da metodologia. [0011](../decisions/0011-reducao-por-indicador.md).

A operação de somar dígitos está nomeada em [REDUCTION_RULES_PROPOSAL.md](REDUCTION_RULES_PROPOSAL.md). As políticas nomeadas lá, `plena`, `mestre-11-22` e `mestre-11-22-33`, são as alternativas deste arquivo. Nenhuma delas estava atribuída a um indicador.

## O que se submete

1. Depois da normalização, A, E, I, O e U são vogais. A letra acentuada herda a classe da base. `Á` é vogal porque a base é A. `Ç` é consoante porque a base é C. `Ñ` é consoante porque a base é N. `Ü` é vogal porque a base é U.
2. As outras letras A–Z são consoantes. W continua consoante, como na ADR 0010. Y continua fora desta lista automática, como na ADR 0009.
3. Cada letra A–Z de um nome já classificado entra na Alma ou na Personalidade, e só numa das duas. A soma original da Alma mais a soma original da Personalidade é a soma original da Expressão. Se um lado está vazio, o outro lado tem a mesma soma original da Expressão.
4. Expressão, Alma e Personalidade usam a mesma regra de parada sobre a própria soma integral: `mestre-11-22-33`.
5. 13, 14, 16, 19, 44 e qualquer outro inteiro fora de 11, 22 e 33 seguem reduzindo. Não entram no Mapa como tema.
6. Alma vazia, Personalidade vazia e confirmação de Y em aberto são três situações diferentes. Nenhuma delas altera a regra de parada.

Os itens 4 e 6 estão separados de propósito. A regra de parada é a mesma. O que acontece antes da redução não é.

## Inventário

| Letra, depois da normalização | Classe | Onde entra |
| --- | --- | --- |
| A, E, I, O, U | Vogal | Expressão e Alma |
| W | Consoante, já aceito | Expressão e Personalidade. Valor 5, já aceito |
| Y | A pessoa confirma cada ocorrência | Expressão sempre, com 7. Alma só se vogal. Personalidade só se consoante |
| B, C, D, F, G, H, J, K, L, M, N, P, Q, R, S, T, V, X, Z | Consoante | Expressão e Personalidade |

Separador não é letra e não entra em soma. Caractere que a ADR 0012 recusa continua recusando o cálculo inteiro. Não há classe para ele.

## Português, espanhol e inglês

A pipeline já aceita é uma só para os três idiomas. Esta proposta não cria exceção por idioma da tela nem por idioma do nome.

O modelo é ortográfico, com uma única consulta fonética: o Y, já aceito. As limitações abaixo são reais. Nenhuma delas pede uma segunda regra, porque a segunda regra quebraria a partição das letras ou a normalização já aceita.

| Fenômeno | Onde aparece | O que a proposta faz | Por que não há regra extra |
| --- | --- | --- | --- |
| H mudo | pt `Henrique`, `hora`; es `Héctor`, `hora` | H é consoante, valor 8 | Apagar o H mudaria a Expressão e a Personalidade. A letra está escrita |
| U de QU/GU mudo ou semivogal | pt `Henrique`, `que`; es `Quevedo` | U é vogal, valor 3 | A letra está escrita. Tirá-la da Alma e não pô-la na Personalidade deixaria a letra fora das duas |
| Trema | es `Agüero`, pt antigo `lingüiça` em nome | A base U continua vogal | O trema já cai em NFD. Não cria classe nova |
| Ditongo e vogal nasal | pt `João`, `mãe`; es `aire` | Cada vogal da base conta | `ÃO` é uma sílaba e duas letras. Fundir as duas mudaria a soma |
| Dígrafos | pt `Filho`, `Nunes`; es `Castillo`, `Charo`; en `Thomas` | Cada letra conta. LL é dois L. CH é C e H. LH é L e H | O dígrafo é grafia de um som, não uma letra da tabela |
| Y | en `Mary`, `Lynn`, `Yolanda`; es conjunção em `García y López`, final de `Uruguay`, início de `Yolanda`; pt nomes como `Yasmin` | Confirmação por ocorrência, já aceita | Em espanhol a conjunção `y` soa vogal. O sistema não deduz isso. Em português a conjunção é `e`, vogal E, valor 5 |
| W | en geral, inclusive galês `Wynn`; pt `Wagner`; es `Wálter` | Consoante no MVP, já aceito | Goodwin trata W como vogal em `Bradshaw`, `Matthew` e `Lowell`. A ADR 0010 já registrou que o MVP não representa o W vocálico |
| E mudo | en `Kate` | E é vogal | A corrente pitagórica conta a letra escrita |

`Henrique` mostra o custo de não fazer exceção. Vogais E, I, U, E somam 22. O U de `QUE` não soa em português brasileiro. A proposta mantém a Alma em 22. Consoantes H, N, R, Q somam 30, e o H mudo entra nessa conta. A Expressão é 52.

`Héctor` mostra o outro lado da mesma escolha. Com H consoante, a Personalidade é 22, a Alma é 11 e a Expressão é 33. Sem o H, os três números seriam outros. A proposta fica com 33, 11 e 22.

## O que as convenções publicadas fazem

Três diferenças aparecem nos manuais. Elas não são a mesma decisão.

A primeira é a fronteira da soma. Hans Decoz, no procedimento público atual de World Numerology, reduz cada palavra do nome e só então soma, parando em 11, 22 ou 33. Matthew Oliver Goodwin, em *Numerology: The Complete Guide*, volume 1 (1981), faz a mesma fronteira por palavra e para em 11 ou 22. Essa fronteira está recusada pela ADR 0011. Adotar a lista de mestres de um desses autores não adota a fronteira dele.

A segunda é a lista de mestres, aplicada aos números centrais do nome como um conjunto:

| Prática | Onde está | Expressão, Alma e Personalidade |
| --- | --- | --- |
| Parar em 11, 22 e 33 | Procedimento público atual de Decoz, nas páginas de Expression, Soul Urge e Personality | A mesma instrução nos três: não reduzir 11, 22 nem 33 |
| Parar só em 11 e 22 | Goodwin, 1981. O livro declara que só se usam os dígitos 1–9 e os mestres 11 e 22 | A operação básica é a mesma. 33 segue para 6 |
| Reduzir até um dígito | Corrente já nomeada neste repositório como `plena` | 11, 22 e 33 não sobrevivem |

A terceira é a classe das letras ambíguas. A, E, I, O e U como vogais, e o restante como consoante, é o núcleo comum. O Y fonético também é comum a Decoz e a Goodwin. O W vogal é escolha de Goodwin, em sílaba com A, E, I, O ou U. Decoz declara que não dá a W o estatuto de vogal. O MVP já seguiu esse segundo caminho.

Há ainda escolhas particulares que esta proposta não absorve:

- Decoz escreve o mestre com a raiz, 11/2, 22/4 e 33/6, e menciona 44, 55 e 66 como números de potência. A própria página dele diz que esses pares não são mestres. Esta proposta guarda a raiz na trilha e não para em 44, 55 nem 66.
- Decoz alerta que somar todas as consoantes de uma vez pode criar um mestre falso ou esconder um mestre de palavra, e o mesmo para dívidas cármicas 13, 14, 16 e 19. A soma integral já foi aceita. A consequência fica: um 16 de palavra, como as vogais de `FABIO`, não é resultado. 13, 14, 16 e 19 continuam reduzindo e não viram capítulo do Mapa.
- Goodwin chama a soma das consoantes de Secret Self. Decoz chama de Personality. O produto já nomeou essa soma Personalidade, em P9. O nome do indicador não muda. A comparação aqui é a conta.
- Goodwin dedica a explicação da energia do mestre ao Caminho de Vida, à Expressão e à Alma. A instrução de cálculo da soma das consoantes continua sendo “dígito ou mestre”. Isso é ênfase de interpretação, matéria de P18, não uma segunda régua aritmética.

Não encontrei, nessas fontes, uma prática difundida que pare em 11 na Alma e não pare na Expressão, ou que conserve 33 só na Personalidade. O que se vê é uma lista só, usada nos três números do nome. As escolas divergem na lista e na fronteira. A fronteira deste repositório já está escolhida.

## Uma régua, três entradas

A pergunta não é se os três indicadores são o mesmo objeto. Não são. A pergunta é se a diferença pede três regras de parada.

O que é diferente, e já está aceito ou está neste inventário:

| | Expressão | Alma | Personalidade |
| --- | --- | --- | --- |
| Letras | Todas | Vogais, com Y só se confirmado vogal | Consoantes, com W e com Y só se confirmado consoante |
| Espera a classe do Y | Não | Sim | Sim |
| Pode ficar vazia num nome válido | Não. Nome aceito tem ao menos uma letra | Sim | Sim |
| Soma seguinte dentro do próprio indicador | Nenhuma | Nenhuma | Nenhuma |

O que a redução precisa decidir, nos três, é uma só coisa: dado um inteiro positivo, a soma integral, em que valor a soma dos dígitos para. Não há, dentro destes três indicadores, uma soma posterior que carregue o mestre. A pendência de P4 sobre “mestre que entra numa conta seguinte” continua valendo para Caminho de Vida, pináculos, desafios e ciclos. Não aparece aqui.

Por isso a recomendação é a mesma política de parada. As diferenças justificadas estão na entrada e no vazio, e estão escritas nas três seções. Aprovar listas diferentes continuaria possível. O efeito está em [Alternativas](#alternativas-consequências-e-recomendação). Não há um caso operacional, nestes três idiomas, que exija essa divisão.

`Héctor` ajuda a ler a tabela sem confundir os indicadores. As somas originais são Expressão 33, Alma 11 e Personalidade 22. Uma única lista `mestre-11-22-33` conserva os três. Uma única lista `mestre-11-22` conserva 11 e 22 e reduz 33 a 6. Uma única lista `plena` entrega 6, 2 e 4. Nenhum desses três desfechos precisa de uma lista por indicador.

A identidade que a trilha precisa guardar é a das somas originais: 11 + 22 = 33. Os resultados reduzidos não obedecem a essa soma. Com a lista recomendada, 11 e 22 e 33 são os próprios resultados. Com `plena`, 2 + 4 = 6, e neste nome coincide. Noutros nomes não coincide. `Ann` tem originais 1 + 10 = 11. Com mestres, os resultados são Alma 1, Personalidade 1 e Expressão 11. 1 + 1 não é 11. A trilha mostra os originais. O resultado apresentado não precisa “fechar” de novo.

## Redução aplicada à soma integral

Vale para os três indicadores, cada um sobre a própria soma.

1. Se não há letra naquele indicador, não há redução. O estado é vazio.
2. Se a soma original está entre 1 e 9, ela é o resultado. Não há mestre.
3. Se a soma original é 11, 22 ou 33, ela é o resultado e é o mestre. A raiz fica registrada e não é aplicada: 2, 4 ou 6.
4. Nos outros casos, somam-se os dígitos decimais. O passo repete. A parada ocorre quando o valor atual é 1–9 ou é 11, 22 ou 33.
5. 10, 12, 13, 14, 16, 19, 20, 21, 23, 29, 30, 38, 44, 66 e os demais continuam. 44 não é mestre. 66 segue 66 → 12 → 3.
6. Um 11 que apareça só no meio de uma palavra, ou como total de uma palavra, não é resultado. `YOLANDA` passa por 22 e termina em 27. As vogais de `MARIA`, dentro de `Ana-Maria`, somam 11, e a Alma do nome é 13.

A raiz não substitui o resultado. P18 ainda escolhe se a chave de texto é o mestre, a raiz ou o par. Esta proposta só obriga a trilha a ter os dois quando o mestre for conservado.

## Expressão

### O que é somado

Todas as letras A–Z da versão normalizada do nome integral de nascimento. Separadores não entram. A classe do Y não tira nem acrescenta letra. Cada Y contribui com 7. W contribui com 5.

### Quando ocorre a redução

Uma vez, depois da soma integral. Não há redução por palavra. Não há parada quando a soma corrente atravessa 11, 22 ou 33 no meio do nome.

Se a soma original já é um dígito de 1 a 9, a redução não tem passo. `A` tem Expressão 1.

### 11, 22 e 33

A política proposta é `mestre-11-22-33`.

`Ann` soma 11. O resultado é 11. A raiz 2 fica na trilha, sem ser o resultado.

`Wynn` soma 22, qualquer que seja a classe do Y. O resultado é 22. A raiz 4 não é aplicada. A classe do Y muda Alma e Personalidade. Não muda esta soma.

`Héctor` soma 33. O resultado é 33. A raiz 6 não é aplicada.

`Ed Lopez` soma 38. O passo é 38 → 11. O resultado é 11. A raiz 2 não é aplicada. A redução por palavra, recusada, faria 29 → 11 e depois 11 + 9 = 20 → 2. O teste dessa fronteira tem de falhar se o resultado for 2.

`Fabio Santos Costa` soma 53 → 8. Este nome não distingue `plena`, `mestre-11-22` e `mestre-11-22-33`.

### Vazio ou não aplicável

Nome aceito tem letra. A Expressão desse nome tem soma. Ela não fica vazia por falta de vogal ou de consoante.

O cálculo recusado, pela ADR 0012, não produz Expressão. Isso é recusa do nome, não um indicador vazio. `ß`, dígito, letra não latina, nome só com separadores: não há soma.

A Expressão não espera a confirmação do Y.

### Soma original e etapas

Para um nome aceito, o snapshot deste indicador guarda:

- a soma original
- as etapas aplicadas, na ordem, começando na soma original
- a raiz não aplicada, quando o resultado for 11, 22 ou 33
- o resultado reduzido
- o mestre, somente quando o resultado for 11, 22 ou 33
- a versão da metodologia, no carimbo já previsto

`Castillo` soma 28. Etapas aplicadas: 28 → 10 → 1. Resultado 1. Sem mestre. O 10 permanece na trilha.

`García y López` soma 66. Etapas: 66 → 12 → 3. Resultado 3. 66 não é mestre. 12 não é mestre.

Ilustração numérica, sem nome: 119 para em 11; 589 para em 22. A parada também pode ocorrer num passo posterior, não só quando a soma original já é o mestre. Um nome corrente raramente chega a 589. A regra mesmo assim cobre o passo.

Somas por palavra e soma corrente letra a letra podem aparecer neste arquivo como contraste. Não são etapas do cálculo.

### Exemplos e limites

| Caso | Soma original | Etapas aplicadas | Resultado | Mestre |
| --- | --- | --- | --- | --- |
| `Fabio Santos Costa` | 53 | 53 → 8 | 8 | nenhum |
| `Ann` | 11 | 11 | 11 | 11, raiz 2 não aplicada |
| `Wynn` | 22 | 22 | 22 | 22, raiz 4 não aplicada |
| `Héctor` | 33 | 33 | 33 | 33, raiz 6 não aplicada |
| `Ed Lopez` | 38 | 38 → 11 | 11 | 11, raiz 2 não aplicada |
| `García y López` | 66 | 66 → 12 → 3 | 3 | nenhum |
| `Castillo` | 28 | 28 → 10 → 1 | 1 | nenhum |
| `YOLANDA` | 27 | 27 → 9 | 9 | o 22 do meio não é resultado |
| Nome recusado | nenhuma | nenhuma | nenhum | nenhum |

## Alma

### O que é somado

As vogais da mesma versão normalizada. A, E, I, O e U entram. A base acentuada entra com elas. Y entra somente se aquela ocorrência foi confirmada como vogal, com valor 7. W não entra. Consoante não entra.

`João` normaliza para `JOAO`. As vogais são O, A e O, soma 13. O til não funde A e O.

`Henrique` inclui o U. A soma das vogais é 22.

### Quando ocorre a redução

Nas mesmas condições da Expressão, sobre a soma das vogais, e só depois que cada Y do nome tiver classe confirmada.

`Maria Jose` tem vogais que somam 22 numa soma só. As vogais de `MARIA` são 11 e as de `JOSE` são 11. Esses dois 11 não são reduzidos à parte. O resultado proposto da Alma é 22, não 4 e não 2 + 2.

Se a soma das vogais já é um dígito, ela é o resultado. `Ann` tem Alma 1.

### 11, 22 e 33

A mesma política, `mestre-11-22-33`.

`Héctor`: vogais E e O somam 11. Resultado 11. Raiz 2 não aplicada.

`Henrique` e `Maria Jose`: soma 22. Resultado 22. Raiz 4 não aplicada.

`García y López`, com o Y confirmado consoante: as outras vogais somam 22. Resultado 22. Com o Y confirmado vogal: 29 → 11. Resultado 11. A Expressão permanece 66 → 3 nos dois casos.

Não há, nestes exemplos, uma Alma cuja soma original seja 33. A regra é a mesma da Expressão: se a soma integral das vogais for 33, o resultado é 33. A ilustração 589 → 22 também serve para este indicador, se um dia a soma das vogais for essa.

As vogais de `FABIO` somam 16. 16 segue para 7. Não é dívida cármica do Mapa. As vogais de `Ana-Maria` somam 13 e seguem para 4. O 11 de `MARIA` não é a Alma do nome.

### Vazio ou não aplicável

Há três estados, e os nomes não se misturam.

| Estado | Quando | O que não se faz |
| --- | --- | --- |
| Incompleto | O nome tem Y e falta confirmação de alguma ocorrência | Não se publica número. Não se trata como vazio. A Expressão pode estar pronta |
| Vazio, não aplicável | A classificação acabou e não há vogal | Não se inventa 0 nem 9. Não se copia a Expressão para este campo |
| Recusa | O nome inteiro foi recusado | Não há indicador |

`Lynn` com Y confirmado consoante: Alma vazia. Com Y confirmado vogal: Alma 7.

`Wynn` com Y confirmado consoante: Alma vazia. O W não preenche esse vazio, mesmo que na pronúncia galesa o W seja vogal. Com Y confirmado vogal: Alma 7. O 5 do W continua fora.

`B` e `W`: Alma vazia. Expressão 2 e 5, respectivamente.

`Y` sozinho, sem confirmação: Alma incompleta. Expressão 7.

Quando a Alma está vazia e a Personalidade não está, a soma original da Personalidade é a soma original da Expressão. Isso é consequência da partição. Não é uma fórmula substituta.

O texto que a pessoa lê diante do vazio continua em P18.

### Soma original e etapas

No estado `calculated`, os mesmos campos da Expressão, sobre a soma das vogais. Isso inclui Alma 11, 22 ou 33, que não foram reduzidas a um dígito.

No estado `empty`, o indicador fica no snapshot sem soma, sem etapas, sem resultado e sem mestre. O nome normalizado e as classes de Y bastam para refazer a conclusão de que não houve vogal.

No estado `incomplete`, não há soma original da Alma. Guardam-se as classes já confirmadas e a falta das outras.

A partição não precisa de uma segunda lista de letras. Nome normalizado, este inventário e as classes de Y reconstruem os dois conjuntos.

### Exemplos e limites

| Caso | Soma original | Resultado proposto | Limite que o caso trava |
| --- | --- | --- | --- |
| `Fabio Santos Costa` | 30 | 3 | O caso de referência não vê mestre |
| `Héctor` | 11 | 11, raiz 2 guardada | Mestre na soma original |
| `Henrique` | 22 | 22, raiz 4 guardada | U mudo continua vogal |
| `Maria Jose` | 22 | 22 | Dois 11 de palavra não são o resultado |
| `García y López`, Y vogal | 29 | 11, raiz 2 guardada | 29 para em 11 |
| `García y López`, Y consoante | 22 | 22 | A classe muda a Alma sem mudar a Expressão |
| `Ana-Maria` | 13 | 4 | 13 segue. O 11 de `MARIA` fica de fora do resultado |
| Vogais de `FABIO`, no nome completo | a soma do nome é 30, não 16 | 3 | 16 é composto de palavra, e segue reduzindo quando é a soma do indicador |
| `Lynn`, Y consoante | nenhuma | vazio | Vazio não é 9 |
| `Wynn`, Y consoante | nenhuma | vazio | W não vira vogal para evitar o vazio |
| `Y` sem confirmação | nenhuma | incompleto | Incompleto não é vazio |
| `Fábio` com a letra acentuada apagada | 29, caminho recusado | não é resultado | Teste negativo. Dobrar mantém a Alma do caso de referência |

## Personalidade

### O que é somado

As consoantes da mesma versão normalizada. Entram B, C, D, F, G, H, J, K, L, M, N, P, Q, R, S, T, V, W, X e Z. W entra com 5. Y entra somente se aquela ocorrência foi confirmada como consoante, com valor 7. Vogal não entra.

`Filho` conta F, L e H. O dígrafo LH não vira uma letra. Soma das consoantes: 17.

`Castillo` conta C, S, T e dois L. Soma 12.

`Héctor` conta H, C, T e R. Soma 22. O H mudo do espanhol permanece.

### Quando ocorre a redução

Nas mesmas condições da Alma, sobre a soma das consoantes, depois da confirmação de cada Y.

`O'Connor` tem consoantes que somam 22. O apóstrofo não entra. O resultado proposto é 22. A frase antiga do caso, de que este nome não produz mestre, deixa de valer se esta proposta for aceita: a Expressão 40 e as vogais 18 não são mestres; as consoantes são.

Se a soma já é um dígito, ela é o resultado. `B` tem Personalidade 2.

### 11, 22 e 33

A mesma política, `mestre-11-22-33`.

`Héctor`: resultado 22, raiz 4 guardada.

`Ed Lopez`: consoantes somam 22. Resultado 22. Na fronteira recusada, `ED` contribui 4 e `LOPEZ` contribui 9, e 13 segue para 4. O resultado do produto, se a proposta for aceita, é 22. Um teste que entregue 4 está errado.

`García y López`, com Y consoante: soma 44. 44 não para. Etapas 44 → 8. Resultado 8. Sem mestre. Com Y vogal, o Y sai deste indicador e a soma fica 37 → 10 → 1.

Não há, nos nomes deste arquivo, uma Personalidade cuja soma original seja 33. Se a soma integral das consoantes for 33, o resultado é 33, pela mesma regra.

`Quevedo`: consoantes somam 16 e seguem para 7. 16 não é conservado.

### Vazio ou não aplicável

Os três estados da Alma valem aqui, com o conjunto trocado.

| Estado | Exemplo | Resultado |
| --- | --- | --- |
| Incompleto | `Mary` sem classe do Y | Sem número de Personalidade. A Expressão pode ser 21 → 3 |
| Vazio | `A`, ou `AEIOU`, ou `Y` confirmado vogal e sozinho | Sem número. `AEIOU` tem Expressão e Alma 24 → 6 |
| Recusa | Nome recusado | Sem indicador |

`Lynn` com Y vogal tem Personalidade 13 → 4. Com Y consoante, a Personalidade é 20 → 2 e a Alma é que fica vazia.

Quando a Personalidade está vazia, a soma original da Alma, se houver vogal, é a soma original da Expressão.

### Soma original e etapas

Iguais às da Alma, sobre as consoantes. O vazio não grava 0. O mestre só é preenchido quando o resultado é 11, 22 ou 33.

`Castillo`: etapas 12 → 3. Resultado 3.

`García y López` com Y consoante: etapas 44 → 8. O 44 fica na trilha porque é a soma original, não porque seja mestre.

### Exemplos e limites

| Caso | Soma original | Resultado proposto | Limite que o caso trava |
| --- | --- | --- | --- |
| `Fabio Santos Costa` | 23 | 5 | 23 não é mestre |
| `Héctor` | 22 | 22, raiz 4 guardada | H mudo entra |
| `O'Connor` | 22 | 22 | Apóstrofo sem valor. Este nome produz mestre na Personalidade |
| `Ed Lopez` | 22 | 22 | A fronteira por palavra daria 4 e está recusada |
| `García y López`, Y consoante | 44 | 8 | 44 não é mestre |
| `García y López`, Y vogal | 37 | 1 | O Y sai da Personalidade |
| `Filho` | 17 | 8 | LH é duas letras |
| `Quevedo` | 16 | 7 | 16 segue. O U não está neste indicador |
| `W` | 5 | 5 | Já é dígito. A Alma deste nome é vazia |
| `AEIOU` | nenhuma | vazio | Nome só de vogais |
| `Y` sem confirmação | nenhuma | incompleto | A Expressão não espera |

## Casos que distinguem as políticas

O caso de referência não distingue. `Fabio Santos Costa` fica 8, 3 e 5 nas três listas, porque 53, 30 e 23 não são 11, 22 nem 33.

| Nome | Indicador | `mestre-11-22-33` | `mestre-11-22` | `plena` |
| --- | --- | --- | --- | --- |
| `Ann` | Expressão 11 | 11 | 11 | 2 |
| `Héctor` | Expressão 33 | 33 | 6 | 6 |
| `Héctor` | Alma 11 | 11 | 11 | 2 |
| `Héctor` | Personalidade 22 | 22 | 22 | 4 |
| `Henrique` | Alma 22 | 22 | 22 | 4 |
| `García y López`, Y vogal | Alma 29 | 11 | 11 | 2 |
| `Ed Lopez` | Expressão 38 | 11 | 11 | 2 |
| `García y López`, Y consoante | Personalidade 44 | 8 | 8 | 8 |

44 dá 8 nas três listas. A escolha da lista não é um detalhe de 44. É a escolha do que fazer com 11, 22 e 33.

## Alternativas, consequências e recomendação

### Alternativas

| Alternativa | Efeito prático | Custo |
| --- | --- | --- |
| Inventário desta proposta | A, E, I, O, U vogais. O resto consoante, com Y e W como já aceitos | H mudo, U mudo, ditongo e dígrafo contam letra por letra. W galês continua consoante |
| Fonética geral, além do Y | Aproximaria `Henrique` e `Héctor` da pronúncia | Deixa de ser reproduzível. A partição e a normalização já aceitas se desfazem. O idioma passaria a ser dado de cálculo |
| W vogal em alguns nomes, como Goodwin | Representaria `Wynn` e `Bradshaw` | Reabre a ADR 0010. Pede outra confirmação humana, no mesmo estilo do Y, ou uma regra que o MVP já recusou |
| `mestre-11-22-33` nos três | Conserva o mestre que Decoz conserva hoje nos três números do nome, na soma integral que a ADR 0011 já escolheu | P18 ganha as chaves 11, 22 e 33 em cada um dos três indicadores. São nove chaves, em três idiomas, além dos dígitos |
| `mestre-11-22` nos três | Alinha a lista à de Goodwin. `Héctor` apresenta Expressão 6, com 33 na trilha | Não há chave 33 nestes indicadores. Quem comparar com uma calculadora Decoz verá 6 onde ela mostra 33 |
| `plena` nos três | Uma função só. `Ann` apresenta 2 | Apaga 11, 22 e 33, que a corrente moderna mais citada conserva nos números do nome |
| Listas diferentes nos três | Possível no desenho da ADR 0011 | O mesmo inteiro seria mestre num indicador e passo noutro. Nenhuma prática difundida examinada aqui pede isso. O catálogo de P18 fica com regra de parada por indicador, sem ganho de conta |

### Consequências da recomendação

Se o inventário e a lista `mestre-11-22-33` forem aceitos nos três:

- P3 fica fechado para o MVP, com a limitação do W já escrita na ADR 0010.
- P7, P8 e P9 ficam com política de redução. P4 continua parcial. Data, Caminho de Vida, dia, ciclos, pináculos, desafios, ano e mês continuam sem política. Aceitar 33 aqui não aceita 33 no Caminho de Vida.
- O motor continua `pending`. Este arquivo não é licença para implementar.
- O caso de referência continua apresentando Expressão 8, Alma 3 e Personalidade 5. A aprovação não muda os números visíveis desse nome. Muda a trilha obrigatória e muda os nomes que caem em 11, 22 ou 33.
- Calculadoras que reduzem por palavra continuam podendo divergir. `Ed Lopez` é o exemplo: esta proposta dá Expressão 11 e Personalidade 22. A fronteira recusada dá Expressão 2 e Personalidade 4. A divergência já era consequência da ADR 0011. A lista de mestres não a apaga.
- Quem comparar com Goodwin verá outra Personalidade nos nomes em que ele conta W como vogal.
- Quem comparar com um sítio que dá valor próprio a `ñ`, ou que expande `ü`, está fora da normalização já aceita. Este inventário não cria essa diferença.
- Alma vazia e Personalidade vazia passam a ter casos de teste completos. O texto segue em P18.
- A trilha de um mestre guarda a raiz não aplicada. A implementação futura não pode mostrar a raiz no lugar do mestre sem uma decisão de P18.

### Recomendação

Aprovar os seis itens de [O que se submete](#o-que-se-submete), com a política `mestre-11-22-33` escrita três vezes, uma em cada indicador, com o mesmo conteúdo.

A repetição é deliberada. Expressão, Alma e Personalidade não herdam a política um do outro por atalho de implementação. Cada pendência, P7, P8 e P9, fica com a própria frase. As três frases coincidem porque a conta é a mesma espécie de soma e porque as fontes que conservam mestres usam uma lista só. As diferenças que importam, conjunto de letras, espera do Y e vazio, já estão nas seções e não são política de parada.

A alternativa que merece ficar ao lado, se a aprovação quiser o conjunto menor e mais antigo, é `mestre-11-22` nos três, não uma lista diferente em cada um. `plena` só se a aprovação quiser abrir mão dos mestres nos números do nome.

Não recomendado: fonética além do Y, reabrir W, parar em 44, conservar 13, 14, 16 ou 19, e dar a um indicador uma lista que os outros não têm.

## Checklist aprovado em 2026-12-06

Os dez itens foram aceitos. As decisões estão nas ADRs [0015](../decisions/0015-inventario-de-vogais.md) e [0016](../decisions/0016-reducao-expressao-alma-personalidade.md). O motor continua `pending`.

1. A, E, I, O e U são vogais. A base acentuada herda a classe.
2. As demais letras A–Z são consoantes, exceto o Y já regulado e o W já consoante.
3. Letra classificada entra numa só das duas somas, Alma ou Personalidade.
4. H mudo, U de QU/GU, ditongo, vogal nasal e dígrafo permanecem letra por letra.
5. Expressão usa `mestre-11-22-33` sobre a soma integral.
6. Alma usa `mestre-11-22-33` sobre a soma integral das vogais.
7. Personalidade usa `mestre-11-22-33` sobre a soma integral das consoantes.
8. 13, 14, 16, 19, 44 e os outros compostos seguem reduzindo nos três.
9. Vazio, incompleto e recusa permanecem distintos. O vazio não grava número.
10. A trilha guarda a soma original, as etapas aplicadas, a raiz não aplicada quando houver mestre, o resultado e o mestre.

## O que esta proposta não fecha

- Caminho de Vida, dia de nascimento, ciclos, pináculos, desafios, ano pessoal e mês pessoal.
- O que fazer com um mestre quando ele entra numa soma seguinte. Esses três indicadores não têm essa soma seguinte.
- O texto de 11, 22, 33, da raiz e do resultado vazio. P18.
- O esquema de versão. P20.
- Qualquer implementação no motor.
