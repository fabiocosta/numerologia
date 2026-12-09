# Casos de teste

Status: **especificação de testes, não suíte automatizada**. Nenhum caso entrou no motor. A metodologia inteira permanece `pending`.

Desde 2026-12-06, Expressão, Alma e Personalidade têm resultado esperado na especificação. O inventário e a política `mestre-11-22-33` estão aceitos nas ADRs [0015](../decisions/0015-inventario-de-vogais.md) e [0016](../decisions/0016-reducao-expressao-alma-personalidade.md). Desde 2026-12-07, a data e o Caminho de Vida também têm resultado esperado, nas ADRs [0018](../decisions/0018-data-de-nascimento.md) e [0019](../decisions/0019-caminho-de-vida.md). O Caminho aceito é a coluna Componentes. Inteiros e algarismos permanecem comparação. Nenhum caso entrou no motor. Desde 2026-12-07, o Dia de Nascimento e os Ciclos de Vida também têm resultado esperado, nas ADRs [0020](../decisions/0020-dia-de-nascimento.md) e [0021](../decisions/0021-ciclos-de-vida.md). Desde 2026-12-07, os Pináculos também têm resultado esperado, na ADR [0022](../decisions/0022-pinaculos.md). Desde 2026-12-07, os Desafios também têm resultado esperado, na ADR [0023](../decisions/0023-desafios.md). Desde 2026-12-07, o Ano Pessoal também tem resultado esperado, na ADR [0026](../decisions/0026-ano-pessoal.md). Desde 2026-12-07, o Mês Pessoal e o Dia Pessoal também têm resultado esperado, na ADR [0027](../decisions/0027-mes-pessoal-e-dia-pessoal.md). Desde 2026-12-07, o recorte do trimestre também tem regra de apresentação, na ADR [0028](../decisions/0028-recorte-do-trimestre.md). O trimestre não tem número próprio.

Aceito e testável na especificação, ainda sem código:

- O nome completo de nascimento é a fonte. Original e normalizado são ambos guardados.
- A soma do nome é integral. Redução por palavra não é o resultado.
- Y vale 7 em qualquer classe. A Expressão inclui todos os Y.
- Alma e Personalidade com Y não finalizam sem a confirmação de cada ocorrência. Não há classificador automático nem IA.
- A classe confirmada entra no snapshot.
- No MVP, W é consoante, vale 5 e não entra na Alma.
- A, E, I, O e U são vogais. As outras letras A–Z são consoantes, fora o Y.
- A classe é ortográfica, letra por letra. H mudo, U de QU ou GU, ditongo e dígrafo não têm exceção.
- Sem vogal, a Alma fica `empty`. Sem consoante, a Personalidade fica `empty`. `empty` não vira 0 nem 9. Y sem classe deixa Alma e Personalidade `incomplete`. Entrada inválida deixa os três `rejected`. Conta concluída, com mestre preservado ou com dígito, fica `calculated`. Os identificadores estão na ADR [0017](../decisions/0017-estados-dos-indicadores-do-nome.md).
- Expressão, Alma e Personalidade usam `mestre-11-22-33` sobre a soma integral.
- O snapshot do nome tem soma original, etapas aplicadas, raiz não aplicada quando houver mestre, resultado final, mestre quando houver, e versão da metodologia.
- A data aceita é gregoriana proléptica, em `YYYY-MM-DD`, com ano de `0001` a `9999`. Data incompleta ou inválida não produz Caminho e não invalida o nome. ADR [0018](../decisions/0018-data-de-nascimento.md).
- O Caminho de Vida é a montagem por componentes. 11, 22 e 33 param no componente e no total. O valor preservado entra na soma. ADR [0019](../decisions/0019-caminho-de-vida.md).
- O Dia de Nascimento é independente. Para em 11 e 22. 33 não entra. O dia original não é um segundo resultado. ADR [0020](../decisions/0020-dia-de-nascimento.md).
- Os Ciclos de Vida são mês, dia e ano. 11 e 22 permanecem. 33 segue para 6. A duração é a tabela da ADR [0021](../decisions/0021-ciclos-de-vida.md). A troca é o aniversário. Em 29 de fevereiro, ano comum, a troca é 1.º de março.
- Os Pináculos são quatro. Mês, dia e ano são reduzidos antes das somas, e 11, 22 e 33 permanecem. Na duração, o Caminho mestre entra reduzido. Os marcos são `T`, `T + 9` e `T + 18`. Não há Pináculo vigente nem dia de transição preenchido. ADR [0022](../decisions/0022-pinaculos.md) e ADR [0025](../decisions/0025-temporalidade-dos-pinaculos.md).
- Os Desafios são quatro diferenças absolutas. Mês, dia e ano entram como um dígito, e 11, 22 e 33 também. Zero é resultado. O terceiro é o principal. Não há desafio vigente nem idade preenchida. ADR [0023](../decisions/0023-desafios.md) e ADR [0024](../decisions/0024-temporalidade-dos-desafios.md).
- O Ano Pessoal é a soma integral do mês, do dia e do ano de referência, até um dígito de 1 a 9. 11, 22 e 33 seguem. O ano não é abreviado. Não há vigente nem cúspide. A consulta anterior ao ano de nascimento não é oferecida, e essa recusa é de produto. ADR [0026](../decisions/0026-ano-pessoal.md).
- O Mês Pessoal e o Dia Pessoal são a soma longa, com o mês civil inteiro e o dia civil inteiro. Dezembro entra como 12. A data consultada segue a ADR 0018. 11, 22 e 33 seguem. Não há vigente nem cúspide individual. A janela do ano é a restrição de produto da ADR 0026. ADR [0027](../decisions/0027-mes-pessoal-e-dia-pessoal.md).
- O trimestre civil agrupa três Meses Pessoais: janeiro–março, abril–junho, julho–setembro ou outubro–dezembro. A pessoa escolhe o ano e o trimestre. Não há soma, número trimestral nem vigente. A data atual não seleciona o período. 29 de fevereiro não move fevereiro. ADR [0028](../decisions/0028-recorte-do-trimestre.md).

A tabela A–Z, a normalização, o inventário e a redução dos três indicadores do nome estão aceitos na especificação. O código do motor continua recusando qualquer cálculo.

Leitura da data de referência, aceita em [0018](../decisions/0018-data-de-nascimento.md): **`1987-01-22` é dia 22, mês 1, ano 1987**. A frase `22/01/1987` não entra no cálculo. A ordem mês/dia faria mês 22, que não existe.

## Como ler o caso de referência

`Fabio Santos Costa` não contém acento, Y, cedilha, til, hífen nem apóstrofo. Não dispara a confirmação de Y. A soma original da Expressão é 53. 17, a soma por palavra, não é o resultado. A Alma é 30 → 3. A Personalidade é 23 → 5. A Expressão é 53 → 8. 53, 30 e 23 não são mestres. Este nome não distingue a lista `mestre-11-22-33` de uma redução plena.

A data `1987-01-22` tem Caminho de Vida 3, pela montagem aceita: dia 22, mês 1, ano 25 → 7, soma 30 → 3. As outras montagens também davam 3 e não são o cálculo. O Dia de Nascimento aceito dessa data é 22, com raiz secundária 4, pela ADR [0020](../decisions/0020-dia-de-nascimento.md).

## TC-REF-NAME — Fabio Santos Costa

A soma original da Expressão é 53. Isso está aceito. 17 é a redução por palavra e deve falhar se for usada como resultado. As colunas de vogais e consoantes usam o inventário aceito. As setas usam `mestre-11-22-33`. Os resultados são Expressão 8, Alma 3 e Personalidade 5.

| Palavra | Letras | Soma | Vogais | Consoantes |
| --- | --- | --- | --- | --- |
| FABIO | F6 A1 B2 I9 O6 | 24 → 6 | A1 I9 O6 = 16 → 7 | F6 B2 = 8 |
| SANTOS | S1 A1 N5 T2 O6 S1 | 16 → 7 | A1 O6 = 7 | S1 N5 T2 S1 = 9 |
| COSTA | C3 O6 S1 T2 A1 | 13 → 4 | O6 A1 = 7 | C3 S1 T2 = 6 |

| Posição | Soma única | Por palavra, recusada | Resultado |
| --- | --- | --- | --- |
| Expressão | 24 + 16 + 13 = 53 | 6 + 7 + 4 = 17 | 8 |
| Alma | 16 + 7 + 7 = 30 | 7 + 7 + 7 = 21 | 3 |
| Personalidade | 8 + 9 + 6 = 23 | já é 23 | 5 |

Nenhum total do nome é 11, 22 ou 33. Conservar esses mestres não muda o resultado apresentado deste nome. Muda a trilha: 53 não é 17, e 30 não é 21.

O composto 16 aparece na soma da palavra `SANTOS` e nas vogais da palavra `FABIO`. Não é resultado de indicador. 16 segue reduzindo quando é a soma do indicador. Não vira tema do Mapa.

Caixa e espaços repetidos não mudam a tabela acima. `FABIO SANTOS COSTA` e `  fabio   santos costa  ` normalizam para as mesmas três palavras. TC-SPACE.

## TC-REF-DATE — 1987-01-22

Ano: 1 + 9 + 8 + 7 = 25; 2 + 5 = 7. 25 não é 11, 22 nem 33.
Mês: 1.
Dia: 22 na soma do Caminho. 2 + 2 = 4 é a raiz não aplicada desse dia, não o valor que entra na soma.

| Regra | Conta | Final | Papel |
| --- | --- | --- | --- |
| Componentes, aceita | 22 + 1 + 7 = 30 → 3 | 3 | Caminho de Vida |
| Dia reduzido antes da soma | 4 + 1 + 7 = 12 → 3 | 3 | Não é o cálculo |
| Inteiros | 22 + 1 + 1987 = 2010 → 3 | 3 | Não é o cálculo |
| Todos os algarismos | 2+2+0+1+1+9+8+7 = 30 → 3 | 3 | Não é o cálculo |

O dígito 3 coincide. O Caminho aceito é o da primeira linha. O Dia de Nascimento aceito é 22, com raiz secundária 4. O dia de calendário 22 permanece como origem e não é um segundo resultado.

## O que muda conforme a regra

| Caso | Regra que o separa | Resultados que divergem |
| --- | --- | --- |
| TC-REF-NAME | Soma integral aceita, ou soma por palavra recusada | Expressão 53 → 8, Alma 30 → 3, Personalidade 23 → 5. 17 não é resultado |
| TC-REF-DATE | Caminho aceito por componentes. Dia de Nascimento aceito à parte | `1987-01-22` tem Caminho 3 e Dia de Nascimento 22. As outras montagens do Caminho não são o cálculo |
| TC-DROP | Dobrar `Á` ou apagar a letra | O caminho aceito é dobrar: os números de TC-REF-NAME. Apagar produz Expressão 52 → 7 e Alma 29 → 11, e esse caminho falha |
| TC-SURNAME | Incluir `Costa` | Expressão 8 ou 4. Alma 3 ou 5. Personalidade 5 ou 8 |
| TC-PARTICLE | Contar `de` | Expressão final permanece 8. Alma 3 ou 8. Personalidade 5 ou 9 |
| TC-Y-CONFIRM | Classe de cada Y confirmada pela pessoa, sem automação | A Expressão inclui todos os Y, cada um valendo 7. Alma e Personalidade ficam incompletas sem o snapshot da classe |
| TC-Y-MARY | Classe confirmada vogal ou consoante | Expressão 21 → 3. Alma 8 ou 1. Personalidade 13 → 4 ou 20 → 2 |
| TC-Y-YOLANDA | O mesmo, numa ocorrência | A regra ortográfica automática não escolhe a classe. Expressão 27 → 9. O 22 do meio não é resultado |
| TC-Y-LYNN | Y confirmado como consoante | Alma vazia. Personalidade 20 → 2. O vazio não vira número |
| TC-W | W no MVP | Consoante, valor 5. Não entra na Alma |
| TC-HECTOR | `mestre-11-22-33` na soma integral | Expressão 33, Alma 11, Personalidade 22. Raízes 6, 2 e 4 não aplicadas |
| TC-ED-LOPEZ | Fronteira recusada com mestre | Integral: Expressão 11 e Personalidade 22. Por palavra: 2 e 4, e esse caminho falha |
| TC-EMPTY-CONSONANT | Nome só de vogais | Personalidade vazia. Não é 0 nem 9 |
| TC-CEDILLA | Dobrar ou apagar `Ç` e `Ã` | 41 → 5, ou 37 → 1 |
| TC-TILDE | Dobrar ou apagar `Ñ` | 26 → 8, ou 21 → 3 |
| TC-RUN | Parar no meio da palavra ao ver 22 | `YOLANDA` termina 27 → 9, ou congela em 22 |
| TC-DATE-22 | Caminho aceito em `2006-03-29` | 22. A redução plena dos componentes, 4, não é o resultado |
| TC-DATE-33 | Caminho aceito em `2018-11-29` | 33. A soma de algarismos, 24 → 6, não é o resultado |
| TC-MASTER-BOUNDARY | Fronteira da soma quando 11 é mestre | 11 ou 2. Ilustração numérica |

## Complementos de nome

### TC-FOLD

`Fabio`, `Fábio` e `F` + `a` + acento agudo combinante + `bio`, seguidos de `Santos Costa`, produzem a mesma sequência `FABIO SANTOS COSTA` se o diacrítico for removido. Os números de TC-REF-NAME se repetem. Este caso não prova o que acontece se a letra acentuada for apagada. Isso é TC-DROP.

### TC-DROP

`Fábio Santos Costa`, apagando `Á` em vez de dobrar.

| Peça | Conta |
| --- | --- |
| Resto de FABIO | F6 B2 I9 O6 = 23 |
| Expressão | 23 + 16 + 13 = 52 → 7 |
| Alma | (16 − 1) + 7 + 7 = 29 |
| Personalidade | 23 → 5, igual à referência, porque a letra perdida é vogal |

29 → 11 na política aceita, se a letra fosse apagada. Dobrar o acento mantém Alma 3. O caminho aceito é dobrar. Apagar a letra é teste negativo: Expressão 52 → 7 e Alma 29 → 11, com raiz 2 não aplicada.

### TC-SURNAME

`Fabio Santos`, sem `Costa`.

| Posição | Soma | Final |
| --- | --- | --- |
| Expressão | 24 + 16 = 40 | 4 |
| Alma | 16 + 7 = 23 | 5 |
| Personalidade | 8 + 9 = 17 | 8 |

### TC-PARTICLE

`Fabio de Santos Costa`. `DE` acrescenta D4 e E5.

| Posição | Soma | Final |
| --- | --- | --- |
| Expressão | 53 + 9 = 62 | 8 |
| Alma | 30 + 5 = 35 | 8 |
| Personalidade | 23 + 4 = 27 | 9 |

A Expressão final coincide com a referência. Alma e Personalidade não coincidem. Um teste que olhe só a Expressão não vê a partícula.

### TC-HYPHEN

`Ana-Maria`, hífen sem valor, duas palavras.

| Palavra | Letras | Soma | Vogais | Consoantes |
| --- | --- | --- | --- | --- |
| ANA | A1 N5 A1 | 7 | 2 | 5 |
| MARIA | M4 A1 R9 I9 A1 | 24 | 11 | 13 |

Todas as letras: 31 → 4. Vogais: 13 → 4. Consoantes: 18 → 9.
Por palavra, a Expressão é 7 + 24 = 31, o mesmo total.
As vogais de `MARIA` são 11. Esse 11 fica na conta da palavra. A Alma do nome é a soma integral 13 → 4. 13 não é mestre.

### TC-APOS

`O'Connor`, apóstrofo sem valor.

| Palavra | Soma | Redução plena |
| --- | --- | --- |
| O | 6 | 6 |
| CONNOR = C3 O6 N5 N5 O6 R9 | 34 | 7 |

Letras juntas: 40 → 4. Por palavra: 6 + 7 = 13 → 4.
Vogais O + O + O = 18 → 9. Consoantes C, N, N e R somam 22.
O apóstrofo não vale número. Isso já está coberto pela normalização aceita.
A Personalidade é 22, com raiz 4 guardada e não aplicada. A Expressão 4 e a Alma 9 não são mestres. O apóstrofo continua sem valor.

### TC-Y-CONFIRM

Nome com um ou mais Y. Esperado pela decisão aceita:

- Cada Y vale 7 na Expressão, esteja na Alma ou na Personalidade.
- A Expressão não fica bloqueada pela classe.
- Alma e Personalidade não são finalizadas enquanto faltar a classe de alguma ocorrência.
- Duas ocorrências podem receber classes diferentes. O snapshot guarda cada uma.
- Nenhum procedimento automático, e nenhuma IA, preenche essa classe.
- A soma do nome continua integral, mesmo que as classes dividam os Y entre Alma e Personalidade.

### TC-W

No MVP, W é consoante e vale 5. Não entra na Alma. O valor já está aceito na ADR 0013. Se um nome tiver apenas W, a Expressão é 5, a Personalidade é 5 e a Alma é vazia. A limitação documentada: um W que na pronúncia seja vogal continua consoante neste MVP. `Wynn` está em TC-WYNN.

### TC-Y-MARY

Ilustração de classe. Os valores M4 A1 R9 Y7 = 21 usam a tabela aceita. A Expressão é 21 → 3. 21 não é 11, 22 nem 33.

O Y entra na Expressão. A Alma só recebe esse 7 se a pessoa confirmar Y como vogal. A Personalidade só o recebe se a pessoa confirmar Y como consoante. Ninguém infere a classe pela posição depois de R.

| Classe confirmada | Efeito estrutural | Resultado |
| --- | --- | --- |
| Vogal | Y entra na Alma e não entra na Personalidade | Alma 8. Personalidade 13 → 4 |
| Consoante | Y entra na Personalidade e não entra na Alma | Alma 1. Personalidade 20 → 2 |

### TC-Y-YOLANDA

Y7 O6 L3 A1 N5 D4 A1.

Soma corrente: 7, 13, 16, 17, 22, 26, 27. Total 27 → 9.
A passagem por 22 não é o resultado, se a parada no meio estiver recusada. TC-RUN.

A classe não é deduzida de “Y inicial antes de O”. A pessoa confirma. A Expressão 27 → 9 não distingue a lista de mestres. O 22 do meio não é resultado.

| Classe confirmada | Efeito estrutural | Resultado |
| --- | --- | --- |
| Consoante | Y na Personalidade | Alma 8. Personalidade 19 → 10 → 1 |
| Vogal | Y na Alma | Alma 15 → 6. Personalidade 12 → 3 |

### TC-Y-LYNN

L3 Y7 N5 N5 = 20 → 2.

| Classe confirmada | Alma | Personalidade |
| --- | --- | --- |
| Vogal | 7, já é dígito | 13 → 4 |
| Consoante | vazia | 20 → 2. A Expressão também é 20 → 2 |

O vazio não vira 9 nem 0. TC-EMPTY-VOWEL é a linha consoante. A classe não é escolhida por uma regra automática. Incompleto, enquanto a classe falta, não é o mesmo estado que vazio.

### TC-CEDILLA

`Conceição` dobrada: C3 O6 N5 C3 E5 I9 C3 A1 O6 = 41 → 5.
Vogais O E I A O = 27 → 9. Consoantes C N C C = 14 → 5.
A soma corrente passa por 22 em `CONCE` e termina em 41.

Sem `Ç` e sem `Ã`: C3 O6 N5 C3 E5 I9 O6 = 37 → 10 → 1.

### TC-TILDE

`Muñoz` dobrada: M4 U3 N5 O6 Z8 = 26 → 8.
Sem `Ñ`: M4 U3 O6 Z8 = 21 → 3.

### TC-REFUSE — caracteres que não entram na tabela

Decisão aceita em [0012](../decisions/0012-normalizacao-do-nome.md). Cada entrada abaixo deixa Expressão, Alma e Personalidade em `rejected`. Nenhuma é reescrita. Não há número.

| Caso | Entrada | O que não pode acontecer |
| --- | --- | --- |
| TC-REFUSE-SS | `ß` | Não vira `SS` |
| TC-REFUSE-FI | `ﬁ` | Não vira `FI` |
| TC-REFUSE-O | `ø` | Não vira `O` |
| TC-REFUSE-L | `ł` | Não vira `L` |
| TC-REFUSE-AE | `æ` | Não vira `AE` |
| TC-REFUSE-WIDE | `Ａ` | Não vira `A`. NFKD não é usado |
| TC-REFUSE-ROMAN | `Ⅲ` | Não vira `III`. NFKD não é usado |
| TC-DIGIT | `Fabio2 Santos Costa` | O `2` não vale 2 e não é apagado |
| TC-NONLATIN | nome em kana, han ou cirílico | Sem transliteração |
| TC-EMPTY | só espaços, ou só hífen | Não há letra. Os três indicadores ficam `rejected` |

Um nome que contenha qualquer um desses caracteres no meio também recusa por inteiro. O nome original não é alterado para “consertar” a entrada.

## Complementos de redução

### TC-RUN

`YOLANDA` termina em 27 → 9 se a soma só reduz no fim.
Congelar ao passar por 22 produz 22. A ordem das letras decidiria o resultado. O resultado aceito é 9. O 22 fica só na soma corrente, e um teste de implementação falha se o 22 for o resultado.

`CONCEICAO` é o segundo exemplo: passa por 22 e termina em 41 → 5.

### TC-MASTER-BOUNDARY

Ilustração. Não é um nome do caso de referência. Duas partes, somas 29 e 9.

| Política | Conta | Resultado |
| --- | --- | --- |
| Soma única, 11 conservado | 38 → 11 | 11 |
| Soma única, redução plena | 38 → 11 → 2 | 2 |
| Por parte, 11 conservado | 29 → 11; 11 + 9 = 20 → 2 | 2 |
| Por parte, redução plena | 2 + 9 = 11 → 2 | 2 |

A fronteira muda o resultado quando o 11 é conservado: 11 numa, 2 na outra. Para nome, a fronteira por partes está recusada. O esperado é a soma única parando em 11. As linhas “por parte” existem para um teste negativo. `Ed Lopez` é o mesmo desencontro com letras: TC-ED-LOPEZ.

### TC-DATE-22

Data ilustrativa 29/03/2006. Não substitui 22/01/1987.

| Peça | Mestre conservado no componente | Redução plena |
| --- | --- | --- |
| Dia 29 | 11 | 2 |
| Mês 3 | 3 | 3 |
| Ano 2006 = 8 | 8 | 8 |
| Soma | 11 + 3 + 8 = 22 | 2 + 3 + 8 = 13 → 4 |

Aqui 22 e 4 são finais diferentes. O Caminho aceito é 22, pela montagem por componentes. A redução plena não é o resultado. Na data de referência, 22 e 4 são tratamentos do dia exibido, e o Caminho aceito é 3.

Todos os dígitos de 29/03/2006: 2+9+0+3+2+0+0+6 = 22. Essa conta coincide com a coluna que conserva o 11. Não coincide com a redução plena.

### TC-DATE-33

Data ilustrativa 29/11/2018.

| Peça | 11 conservado | Redução plena |
| --- | --- | --- |
| Dia 29 | 11 | 2 |
| Mês 11 | 11 | 2 |
| Ano 2018 = 11 | 11 | 2 |
| Soma | 33 | 6 |

Se 33 também for mestre, o final é 33. Essa é a política aceita do Caminho. Se a lista fosse só 11 e 22, 33 reduziria a 6, e essa lista não foi escolhida. Todos os dígitos: 2+9+1+1+2+0+1+8 = 24 → 6. Essa montagem não é o cálculo. Este caso não altera a lista da Expressão, da Alma nem da Personalidade.

## Resultados de P5 e P6

Aceitos em [0018](../decisions/0018-data-de-nascimento.md) e [0019](../decisions/0019-caminho-de-vida.md). A coluna Componentes é o Caminho de Vida. Inteiros e algarismos não são o cálculo. Nenhum número entrou no motor. O Dia de Nascimento está na ADR [0020](../decisions/0020-dia-de-nascimento.md). Os Ciclos de Vida estão na ADR [0021](../decisions/0021-ciclos-de-vida.md). Os Pináculos estão na ADR [0022](../decisions/0022-pinaculos.md). Os Desafios estão na ADR [0023](../decisions/0023-desafios.md). O Ano Pessoal está na ADR [0026](../decisions/0026-ano-pessoal.md). O Mês Pessoal e o Dia Pessoal estão na ADR [0027](../decisions/0027-mes-pessoal-e-dia-pessoal.md). O trimestre civil está na ADR [0028](../decisions/0028-recorte-do-trimestre.md) e não tem fórmula própria. P18 continua sem texto.

`1987-01-22` é dia 22, mês 1, ano 1987. A frase localizada não entra no cálculo.

| Caso | Entrada | O que a especificação afirma |
| --- | --- | --- |
| TC-DATE-INCOMPLETE | Dia, mês ou ano ausente | Não há Caminho. Os indicadores do nome, se o nome for válido, permanecem |
| TC-DATE-INVALID | `1987-04-31`, `1900-02-29`, mês 22, ano 87, data com horário ou fuso | Não há conserto e não há Caminho. `2000-02-29` é data gregoriana proléptica possível. `87` não vira `1987` nem `0087` |
| TC-DATE-ORDER | A frase `22/01/1987` | A data de cálculo é `1987-01-22`. A leitura mês/dia produziria mês 22 |

| Data | Componentes, resultado aceito | Inteiros, não usados | Algarismos, não usados |
| --- | --- | --- | --- |
| 1950-01-04 | 11 | 2 | 2 |
| 1980-01-03 | 4 | 22 | 22 |
| 1988-11-03 | 22 | 4 | 4 |
| 1973-11-29 | 6 | 6 | 33 |
| 2018-11-29 | 33 | 6 | 6 |
| 2006-03-29 | 22 | 4 | 22 |
| 1900-01-09 | 11 | 11 | 2 |
| 1988-01-20 | 11 | 11 | 11 |
| 1987-01-22 | 3 | 3 | 3 |

Inteiros e algarismos não são equivalentes quando 11, 22 ou 33 param. A discordância possível é o mestre contra a raiz. As três colunas não produzem três números diferentes. As contas permanecem na proposta.

## Resultados de P10

Aceitos em [0020](../decisions/0020-dia-de-nascimento.md). A coluna «Para em 11 e 22» é o resultado principal. Calendário e redução plena não são o cálculo. O dia original fica na trilha e não é um segundo resultado. Nenhum número entrou no motor. O Ano Pessoal está na ADR [0026](../decisions/0026-ano-pessoal.md). O Mês Pessoal e o Dia Pessoal estão na ADR [0027](../decisions/0027-mes-pessoal-e-dia-pessoal.md). O trimestre civil está na ADR [0028](../decisions/0028-recorte-do-trimestre.md) e não tem fórmula própria. P18 continua sem texto. Os Ciclos de Vida estão na seção seguinte. Os Pináculos e os Desafios estão depois deles.

| Dia | Calendário, origem | Plena, não usada | Resultado aceito |
| --- | --- | --- | --- |
| 1 | 1 | 1 | 1 |
| 9 | 9 | 9 | 9 |
| 11 | 11 | 2 | 11 |
| 13 | 13 | 4 | 4 |
| 19 | 19 | 1 | 1 |
| 22 | 22 | 4 | 22 |
| 29 | 29 | 2 | 11 |
| 30 | 30 | 3 | 3 |
| 31 | 31 | 4 | 4 |

A coluna que também parasse em 33 repetiria o resultado aceito. Nenhum dia de 1 a 31 é 33. `1987-01-22` tem Caminho 3 pela ADR 0019 e Dia de Nascimento 22 pela ADR 0020. O dia 19 tem resultado intermediário 10 e resultado principal 1. O dia 13 não preserva 13.

## Resultados de P11

Aceitos em [0021](../decisions/0021-ciclos-de-vida.md). Especificação documental. Nenhum número entrou no motor. O Caminho citado é o da ADR 0019 e só escolhe a linha de duração. O número do ciclo não usa a lista do Caminho: 33 no ano do ciclo segue para 6. `36 − d` não é a regra. No Caminho 1, 35 não é `T`. A faixa 25–26 do livro de 2002 não é a linha do Caminho 2. 1.º de janeiro não é a fronteira.

Premissa da idade: a idade completa é o número de aniversários já ocorridos. No aniversário, a idade nova já vale. Para nascimento em 29 de fevereiro, o aniversário em ano bissexto é 29 de fevereiro. Em ano comum, é 1.º de março, e em 28 de fevereiro a idade ainda é a anterior.

### Números

| Caso | Data | Mês | Dia | Ano | O que a conta mostra |
| --- | --- | --- | --- | --- | --- |
| TC-CYCLE-JAN | `1987-01-22` | 1 | 22 | 7 | Janeiro permanece 1. O dia 22 permanece. O ano 25 segue para 7. 25 não é resultado |
| TC-CYCLE-OCT | `1980-10-15` | 1 | 6 | 9 | Outubro, 10, segue para 1. O dia 15 segue para 6 |
| TC-CYCLE-NOV | `1994-11-22` | 11 | 22 | 5 | Novembro permanece 11. Não reduz a 2. O dia 22 permanece. O ano 23 segue para 5 |
| TC-CYCLE-DEC | `1985-12-31` | 3 | 4 | 5 | Dezembro, 12, segue para 3. O dia 31 segue para 4 |
| TC-CYCLE-D11 | `1980-07-11` | 7 | 11 | 9 | O dia 11 permanece 11 |
| TC-CYCLE-D29 | `2018-11-29` | 11 | 11 | 11 | O dia 29 segue para 11. Os três ciclos são 11. O ano 11 permanece |
| TC-CYCLE-Y11 | `2009-03-15` | 3 | 6 | 11 | O ano 2009 soma 11 e permanece 11 |
| TC-CYCLE-Y22 | `1939-11-11` | 11 | 11 | 22 | Mês 11, dia 11 e ano 22 permanecem. Os três ciclos preservam mestre |
| TC-CYCLE-Y33 | `6999-01-01` | 1 | 1 | 6 | O ano soma 33 e o ciclo segue para 6. O componente do Caminho permanece 33, pela ADR 0019. O Caminho é 8, não 33 |
| TC-CYCLE-13 | `1994-04-13` | 4 | 4 | 5 | O dia 13 segue para 4. 13 não é o ciclo |
| TC-CYCLE-14 | `1990-01-14` | 1 | 5 | 1 | O dia 14 segue para 5. O ano passa por 19 e por 10 e termina em 1. 14, 19 e 10 não são resultado |
| TC-CYCLE-16 | `1980-01-16` | 1 | 7 | 9 | O dia 16 segue para 7. 16 não é o ciclo |
| TC-CYCLE-19 | `1975-01-19` | 1 | 1 | 22 | O dia 19 segue para 10 e depois para 1. O ano 22 permanece. 19 e 10 não são resultado |

`1984-02-29` tem ciclos 2, 11 e 22. O ano 1984 soma 22 e permanece. O dia 29 segue para 11.

### Duração

A coluna `T` é a primeira transição. A coluna `T + 27` é a segunda. A última idade do primeiro ciclo é `T − 1`. A do segundo é `T + 26`.

| Caso | Data | Caminho | `T` | `T + 27` | 1.º dia do 2.º ciclo | 1.º dia do 3.º ciclo |
| --- | --- | --- | --- | --- | --- | --- |
| TC-CYCLE-LP1 | `1999-09-09` | 1 | 26 | 53 | `2025-09-09` | `2052-09-09` |
| TC-CYCLE-LP2 | `2009-03-15` | 2 | 34 | 61 | `2043-03-15` | `2070-03-15` |
| TC-CYCLE-LP3 | `1987-01-22` | 3 | 33 | 60 | `2020-01-22` | `2047-01-22` |
| TC-CYCLE-LP4 | `1994-04-13` | 4 | 32 | 59 | `2026-04-13` | `2053-04-13` |
| TC-CYCLE-LP5 | `1990-01-30` | 5 | 31 | 58 | `2021-01-30` | `2048-01-30` |
| TC-CYCLE-LP6 | `2000-02-29` | 6 | 30 | 57 | `2030-03-01` | `2057-03-01` |
| TC-CYCLE-LP7 | `2000-02-03` | 7 | 29 | 56 | `2029-02-03` | `2056-02-03` |
| TC-CYCLE-LP8 | `1939-11-11` | 8 | 28 | 55 | `1967-11-11` | `1994-11-11` |
| TC-CYCLE-LP9 | `1980-07-11` | 9 | 27 | 54 | `2007-07-11` | `2034-07-11` |
| TC-CYCLE-LP11 | `1994-11-22` | 11 | 34 | 61 | `2028-11-22` | `2055-11-22` |
| TC-CYCLE-LP22 | `1985-11-15` | 22 | 32 | 59 | `2017-11-15` | `2044-11-15` |
| TC-CYCLE-LP33 | `2018-11-29` | 33 | 30 | 57 | `2048-11-29` | `2075-11-29` |

`1999-09-09` não transiciona em `2034-09-09`. Essa data seria a fórmula `36 − 1 = 35`, rejeitada. `2009-03-15` não transiciona em `2035-03-15`. Essa data seria o extremo de cima do livro de 2002 para o Caminho 2, rejeitado. `1994-11-22` usa a linha do 2, não `36 − 11 = 25`. `1985-11-15` usa a linha do 4. Os ciclos dessa data são 11, 6 e 5.

A linha do Caminho 33 é extrapolação aprovada. Repete as idades do Caminho 6. Não é célula publicada por Decoz. Em `2018-11-29` os três números do ciclo são 11. A duração não usa esses 11. Usa o Caminho 33.

`6999-01-01` tem Caminho 8, não 33. A duração é a linha 8: `T = 28`, segundo ciclo em `7027-01-01`, terceiro em `7054-01-01`. O terceiro número do ciclo é 6. A linha 33 não se aplica a essa data.

### Fronteiras

`1990-01-30`, Caminho 5, ciclos 1, 3 e 1. `T = 31`. `T + 27 = 58`.

| Data de consulta | Idade completa | Ciclo vigente | Número |
| --- | --- | --- | --- |
| `2021-01-01` | 30 | primeiro | 1 |
| `2021-01-29` | 30 | primeiro | 1 |
| `2021-01-30` | 31 | segundo | 3 |
| `2021-01-31` | 31 | segundo | 3 |
| `2021-06-15` | 31 | segundo | 3 |
| `2048-01-29` | 57 | segundo | 3 |
| `2048-01-30` | 58 | terceiro | 1 |

`2021-01-01` não abre o segundo ciclo. A fronteira não é 1.º de janeiro.

### 29 de fevereiro

`1984-02-29` é bissexto. Ciclos 2, 11 e 22. Caminho 8, porque `2 + 11 + 22 = 35` segue para 8. `T = 28`. `T + 27 = 55`. 2012 é bissexto. 2039 não é.

| Data de consulta | Idade completa | Ciclo vigente | Número |
| --- | --- | --- | --- |
| `2012-02-28` | 27 | primeiro | 2 |
| `2012-02-29` | 28 | segundo | 11 |
| `2012-03-01` | 28 | segundo | 11 |
| `2039-02-28` | 54 | segundo | 11 |
| `2039-03-01` | 55 | terceiro | 22 |

A primeira transição cai em ano bissexto e usa 29 de fevereiro. A segunda cai em ano comum e usa 1.º de março.

`2000-02-29` tem ciclos 2, 11 e 2. Caminho 6. `T = 30`. `T + 27 = 57`. 2030 e 2057 não são bissextos. `2028-02-29` existe, é a idade 28, e não é a transição.

| Data de consulta | Idade completa | Ciclo vigente | Número |
| --- | --- | --- | --- |
| `2030-02-28` | 29 | primeiro | 2 |
| `2030-03-01` | 30 | segundo | 11 |
| `2057-02-28` | 56 | segundo | 11 |
| `2057-03-01` | 57 | terceiro | 2 |

28 de fevereiro não abre o ciclo novo. `1900-02-29` não é data aceita.

### Trilha

A trilha futura registra, para uma data aceita, a regra de duração aplicada, a idade de transição e o dia da fronteira temporal. Os três números não substituem esses campos. Em `2018-11-29` os três números são 11, e a duração vem do Caminho 33.

| Caso | Regra registrada | Idade de transição | Dias de fronteira |
| --- | --- | --- | --- |
| TC-CYCLE-LP1 | Tabela da ADR 0021, linha 1. Não é `36 − 1` | `T = 26`. A segunda é 53 | `2025-09-09` e `2052-09-09`. `2034-09-09` não é fronteira |
| TC-CYCLE-LP2 | Tabela da ADR 0021, linha 2. Não é a faixa 25–26 | `T = 34`. A segunda é 61 | `2043-03-15` e `2070-03-15`. `2035-03-15` não é fronteira |
| TC-CYCLE-LP33 | Extrapolação aprovada da linha 6. Não é célula de Decoz | `T = 30`. A segunda é 57 | `2048-11-29` e `2075-11-29` |
| TC-CYCLE-LP6 | Tabela da ADR 0021, linha 6 | `T = 30`. A segunda é 57 | `2030-03-01` e `2057-03-01`. `2030-02-28` não é fronteira |

Data incompleta ou inválida não registra regra, idade de transição nem dia de fronteira.

### Validação

| Caso | Entrada | O que a especificação afirma |
| --- | --- | --- |
| TC-CYCLE-INCOMPLETE | Dia, mês ou ano ausente | Não há ciclos e não há `T`. Os indicadores do nome, se o nome for válido, permanecem |
| TC-CYCLE-INVALID | `1987-04-31`, `1900-02-29`, mês 22, ano 87, data com horário ou fuso | Não há conserto, não há ciclos e não há idade de transição. A recusa não invalida Expressão, Alma nem Personalidade |

## Resultados de P12

Aceitos em [0022](../decisions/0022-pinaculos.md). Especificação documental. Nenhum número entrou no motor. A forma interna é `YYYY-MM-DD`. 11/05/1984 é `1984-05-11`. O Caminho citado é o da ADR 0019 e só fornece o número que a duração reduz. A lista dos Ciclos de Vida não é a desta conta: aqui 33 pode ser resultado. A fronteira dos Ciclos de Vida não é a do Pináculo. A ADR [0025](../decisions/0025-temporalidade-dos-pinaculos.md) decide que estes casos apresentam os marcos de idade e não preenchem dia de transição nem Pináculo vigente.

### Números

| Caso | Data | Mês | Dia | Ano | P1 | P2 | P3 | P4 | Origem |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| TC-PIN-1984 | `1984-05-11` | 5 | 11 | 22 | 7 | 33 | 4 | 9 | Publicada. Relatório demonstrativo de World Numerology para 11 de maio de 1984 |
| TC-PIN-1949 | `1949-05-15` | 5 | 6 | 5 | 11 | 11 | 22 | 1 | Números publicados na página atual *Pinnacle Cycles* |
| TC-PIN-2002 | `2002-11-18` | 11 | 9 | 4 | 2 | 4 | 6 | 6 | Reconstruída pela regra aprovada. Não é exemplo publicado |

`1984-05-11`: P1 = 5 + 11 = 16 → 7. P2 = 11 + 22 = 33. P3 = 7 + 33 = 40 → 4. P4 = 5 + 22 = 27 → 9. O 33 do segundo resultado entra inteiro na soma do terceiro.

`1949-05-15`: o dia 15 segue para 6. O ano 23 segue para 5. P1 = 5 + 6 = 11. P2 = 6 + 5 = 11. P3 = 11 + 11 = 22. P4 = 5 + 5 = 10 → 1. 11 e 22 permanecem.

`2002-11-18`: o dia 18 segue para 9. O ano segue para 4. P1 = 11 + 9 = 20 → 2. P2 = 9 + 4 = 13 → 4. P3 = 2 + 4 = 6. P4 = 11 + 4 = 15 → 6. 20, 13 e 15 não são resultado. A conta que soma o dia 18 sem reduzir produz 11, 22, 33 e 6, e não é o resultado.

A investigação não encontrou 33 no terceiro Pináculo quando os componentes são reduzidos antes das somas. Isso é dedução. Não é frase de Decoz, não é caso desta tabela e não é invariante. A varredura não está reproduzida no repositório.

### Duração

`d` é o Caminho quando ele já é dígito. Caminho 11 usa 2. As idades da fórmula são `T`, `T + 9` e `T + 18`. Nenhuma coluna abaixo é o dia da troca.

| Caso | Caminho | `d` | `T` | `T + 9` | `T + 18` | Origem das idades |
| --- | --- | --- | --- | --- | --- | --- |
| TC-PIN-1984 | 11 | 2 | 34 | 43 | 52 | Aplicação da regra. O relatório demonstrativo não é fonte dessas idades |
| TC-PIN-1949 | 7 | 7 | 29 | 38 | 47 | Publicadas no livro de 2002, páginas 218–219, para esta data e este Caminho. O dia não está nessas páginas |
| TC-PIN-2002 | 6 | 6 | 30 | 39 | 48 | Aplicação da regra sobre conta reconstruída. Não são idades publicadas |

A página atual publica, à parte destas três datas, o Caminho 8 na idade 28. `36 − 8 = 28`. O trecho de 2002 consultado não determina a redução de 11, 22 e 33. A regra deste caso é a da página atual, que determina essa redução.

O livro relaciona a mudança aos Anos Pessoais 9 e 1. Para `1949-05-15`, a idade 29 cai em 1978. A conta de compatibilidade da investigação dá 9 em 1978 e 1 em 1979. Essa conta não é caso de P14, não escolhe o dia e não é regra operacional.

### O que a apresentação não preenche

A ADR 0025 não escolhe aniversário, ano civil, posse do dia da idade `T`, intervalo exato entre aniversários, 29 de fevereiro, horário, fuso nem Pináculo vigente. A relação com os Anos Pessoais 9 e 1 permanece contexto e não é regra destes casos. A fronteira dos Ciclos de Vida, inclusive 1.º de março, não entra.

Data incompleta ou inválida não produz Pináculos nem `T`.

### Trilha

A trilha futura registra os quatro números, as etapas, o Caminho, o dígito da duração e as três idades da fórmula. Não registra dia de calendário da transição nem vigente.

| Caso | Regra registrada | Idades da fórmula | Dia de transição e vigente |
| --- | --- | --- | --- |
| TC-PIN-1984 | Página atual. Caminho 11 reduzido a 2 só na duração | 34, 43 e 52 | Não se determina. O campo não é preenchido |
| TC-PIN-1949 | Página atual. Caminho 7. As idades coincidem com o livro de 2002 | 29, 38 e 47 | Não se determina. O campo não é preenchido |
| TC-PIN-2002 | Página atual. Caminho 6. Conta reconstruída | 30, 39 e 48 | Não se determina. O campo não é preenchido |

## Resultados de P13

Aceitos em [0023](../decisions/0023-desafios.md). Especificação documental. Nenhum número entrou no motor. A forma interna é `YYYY-MM-DD`. 22/01/1987 é `1987-01-22`. O Caminho da ADR 0019 não muda: em `1987-01-22` continua 3, e o dia 22 entra no desafio como 4. A lista dos Pináculos não é a desta conta: aqui 11, 22 e 33 são reduzidos antes da subtração. A fronteira dos Ciclos de Vida e as idades dos Pináculos não preenchem o desafio. A ADR [0024](../decisions/0024-temporalidade-dos-desafios.md) decide que estes casos não preenchem idade, dia de transição nem desafio vigente. Zero é resultado e não é `empty`. O terceiro número é o principal.

### Números

| Caso | Data | Mês | Dia | Ano | D1 | D2 | D3 | D4 | Origem |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| TC-CHAL-1987 | `1987-01-22` | 1 | 4 | 7 | 3 | 3 | 0 | 6 | Aplicação da regra aprovada. O zero do principal é resultado |
| TC-CHAL-1962 | `1962-07-03` | 7 | 3 | 9 | 4 | 6 | 2 | 2 | Publicada. Página atual *The Challenges*, exemplo 7/3/1962 |
| TC-CHAL-1936 | `1936-10-12` | 1 | 3 | 1 | 2 | 2 | 0 | 0 | Publicada. Página atual de procedimentos matemáticos. Os dois zeros são resultado |
| TC-CHAL-1991 | `1991-07-07` | 7 | 7 | 2 | 0 | 5 | 5 | 5 | Números publicados no relatório Decoz de 1985/2003. As idades desse relatório não são a regra |
| TC-CHAL-1984 | `1984-05-11` | 5 | 2 | 4 | 3 | 2 | 1 | 1 | Aplicação. O dia 11 entra como 2 e o ano 22 entra como 4 |

`1987-01-22`: o dia 22 segue para 4. O ano 25 segue para 7. D1 = |1 − 4| = 3. D2 = |4 − 7| = 3. D3 = |3 − 3| = 0. D4 = |1 − 7| = 6. Conservar o 22 na subtração não é o resultado.

`1962-07-03`: mês 7, dia 3, ano 18 → 9. D1 = |7 − 3| = 4. D2 = |3 − 9| = 6. D3 = |4 − 6| = 2. D4 = |7 − 9| = 2.

`1936-10-12`: o mês 10 segue para 1. O dia 12 segue para 3. O ano 19 segue para 1. D1 = 2. D2 = 2. D3 = 0. D4 = 0.

`1991-07-07`: mês 7, dia 7, ano 20 → 2. D1 = 0. D2 = 5. D3 = 5. D4 = 5. O zero do primeiro é resultado.

`1984-05-11`: o dia 11 segue para 2. O ano 22 segue para 4. D1 = |5 − 2| = 3. D2 = |2 − 4| = 2. D3 = |3 − 2| = 1. D4 = |5 − 4| = 1.

A leitura comparativa de Machado, com um dígito e três diferenças, não é o resultado destes casos. Em `1987-01-22` ela daria 3, 6 e 3, e o principal deixaria de ser 0.

### O que a apresentação não preenche

A ADR 0024 não escolhe idade, aniversário, ano civil, 29 de fevereiro, horário, fuso nem um desafio vigente. Também não escolhe qual frase de Decoz fecharia o segundo desafio. Essas faixas permanecem contexto documental. A fronteira dos Ciclos de Vida, inclusive 1.º de março, e as idades dos Pináculos não entram nestes casos.

Data incompleta ou inválida não produz Desafios.

### Trilha

A trilha futura registra os quatro números, as reduções até um dígito, a marca de que 0 é resultado e a marca de que o terceiro é o principal. Não registra idade, dia de fronteira nem vigente.

| Caso | Regra registrada | Resultados | Principal | Idade, fronteira e vigente |
| --- | --- | --- | --- | --- |
| TC-CHAL-1987 | Página atual. Dia 22 reduzido a 4 só no desafio. O Caminho continua 3 | 3, 3, 0, 6 | D3 = 0 | Não se determina. O campo não é preenchido |
| TC-CHAL-1962 | Página atual. Exemplo publicado | 4, 6, 2, 2 | D3 = 2 | Não se determina. O campo não é preenchido |
| TC-CHAL-1936 | Página atual. Exemplo publicado com zero | 2, 2, 0, 0 | D3 = 0 | Não se determina. O campo não é preenchido |
| TC-CHAL-1991 | Números do relatório de 2003. As idades impressas não entram | 0, 5, 5, 5 | D3 = 5 | Não se determina. O campo não é preenchido |
| TC-CHAL-1984 | Página atual. Dia 11 e ano 22 reduzidos antes da subtração | 3, 2, 1, 1 | D3 = 1 | Não se determina. O campo não é preenchido |

## Resultados de P14

Aceitos em [0026](../decisions/0026-ano-pessoal.md). Especificação documental. Nenhum número entrou no motor. A trilha canônica é a soma integral do mês, do dia e do ano de referência. O Número de Sol e a redução das partes antes da soma aparecem abaixo só como comparação: o dígito pode coincidir, e essas trilhas não são o cálculo. 11, 22 e 33 seguem até um dígito. Não há Ano Pessoal vigente nem cúspide preenchida. A consulta anterior ao ano de nascimento não produz número, e essa recusa é de produto.

### Números

| Caso | Mês | Dia | Ano de referência | Soma | Etapas | Resultado | Origem |
| --- | --- | --- | --- | --- | --- | --- | --- |
| TC-PY-2026-MAY15 | 5 | 15 | 2026 | 2046 | 12, depois 3 | 3 | Publicada. Página atual de leitura. 15 de maio de 2026 |
| TC-PY-2026-APR12 | 4 | 12 | 2026 | 2042 | 8 | 8 | O dígito 8 está publicado pela página de previsão, pela trilha do Número de Sol. A soma integral é a trilha aceita |
| TC-PY-1999-MAY12 | 5 | 12 | 1999 | 2016 | 9 | 9 | O dígito 9 está publicado pela página do software, com as partes já reduzidas. A soma integral é a trilha aceita |
| TC-PY-2025-MAY15 | 5 | 15 | 2025 | 2045 | 11, depois 2 | 2 | A página do Número de Sol publica `2027 → 11 → 2` para o Sol 2 em 2025. Maio 15 é o Sol 2 dessa página. O 11 não fica |
| TC-PY-1380-MAY14 | 5 | 14 | 1380 | 1399 | 22, depois 4 | 4 | Aplicação da redução aceita. O 22 não fica. Não é exemplo publicado |
| TC-PY-6970-FEB27 | 2 | 27 | 6970 | 6999 | 33, depois 6 | 6 | Aplicação da redução aceita. O 33 não fica. Não é exemplo publicado |
| TC-PY-1996-FEB08 | 2 | 8 | 1996 | 2006 | 8 | 8 | Aplicação da soma integral para o ano civil 1996. O período de aniversário a aniversário não é o resultado |
| TC-PY-2026-FEB29 | 2 | 29 | 2026 | 2057 | 14, depois 5 | 5 | Aplicação. 29 de fevereiro entra como mês 2 e dia 29. Não há deslocamento para 1.º de março |

`2026` abreviado para `26`, no caso de 15 de maio, daria `5 + 15 + 26 = 46 → 10 → 1`. Esse 1 não é o Ano Pessoal. O ano aceito é 2026, e o resultado é 3.

No caso de 15 de maio de 2026, a trilha do Número de Sol é `20 → 2` e `2 + 2026 = 2028 → 12 → 3`. A trilha das partes é mês 5, dia 6, ano `10 → 1`, total `12 → 3`. As duas chegam a 3. A trilha gravada é `2046 → 12 → 3`.

A leitura de Machado para 8 de fevereiro e o ano de interesse 1996 também chega ao dígito 8, por `8 + 2 + 7 = 17 → 8`, no período de 08/02/1996 a 08/02/1997. Esse período e essa trilha não são o resultado.

### O que a apresentação não preenche

A ADR 0026 não escolhe 1.º de janeiro, aniversário, duração de cúspide, 29 de fevereiro como fronteira, hora nem fuso. Também não escolhe um Ano Pessoal vigente. A sobreposição descrita por Decoz permanece contexto.

Para nascimento em 1987, o ano de referência 1986 não é oferecido. A fórmula não é executada nessa consulta. O ano 1987 é oferecido. A validação do intervalo é independente da soma.

Data incompleta ou inválida não produz Ano Pessoal.

### Trilha

A trilha futura registra mês, dia, ano de referência, soma original, etapas e dígito. Não registra vigente, cúspide, hora nem fuso.

| Caso | Regra registrada | Resultado | Vigente e cúspide |
| --- | --- | --- | --- |
| TC-PY-2026-MAY15 | Soma integral publicada | 3 | Não se determina. O campo não é preenchido |
| TC-PY-2026-APR12 | Soma integral. O dígito publicado coincide | 8 | Não se determina. O campo não é preenchido |
| TC-PY-1999-MAY12 | Soma integral. O dígito publicado coincide | 9 | Não se determina. O campo não é preenchido |
| TC-PY-2025-MAY15 | O 11 da redução segue para 2 | 2 | Não se determina. O campo não é preenchido |
| TC-PY-1380-MAY14 | O 22 da redução segue para 4 | 4 | Não se determina. O campo não é preenchido |
| TC-PY-6970-FEB27 | O 33 da redução segue para 6 | 6 | Não se determina. O campo não é preenchido |
| TC-PY-1996-FEB08 | Ano civil 1996. O aniversário não delimita o resultado | 8 | Não se determina. O campo não é preenchido |
| TC-PY-2026-FEB29 | Dia 29 entra na soma. Não há regra especial de fronteira | 5 | Não se determina. O campo não é preenchido |

## Resultados de P15

Aceitos em [0027](../decisions/0027-mes-pessoal-e-dia-pessoal.md). Especificação documental. Nenhum número entrou no motor. A trilha é a soma longa. A forma curta coincide no dígito e não é o cálculo. Dezembro entra como 12. A apresentação que reduz 12 a 3 antes da soma não é a trilha. 11, 22 e 33 seguem até um dígito. Não há vigente nem cúspide individual. A data consultada segue a ADR 0018. A janela a partir do ano de nascimento é restrição de produto da ADR 0026. Dentro de 1987, um mês anterior a 22 de janeiro continua no intervalo oferecido. O Caminho de `1987-01-22` continua 3 e não entra.

O Ano Pessoal dessa data é o da ADR 0026: 2026 dá `2049 → 15 → 6`; 2027 dá `2050 → 7`.

### Meses

| Caso | Conta longa | Forma curta, só comparação | Dígito |
| --- | --- | --- | --- |
| TC-PM-1987-2026-10 | `1 + 22 + 2026 + 10 = 2059 → 16 → 7` | `6 + 10 = 16 → 7` | 7 |
| TC-PM-1987-2026-11 | `2060 → 8` | `6 + 11 = 17 → 8` | 8 |
| TC-PM-1987-2026-12 | `1 + 22 + 2026 + 12 = 2061 → 9` | `6 + 12 = 18 → 9` | 9 |
| TC-PM-1987-2027-01 | `1 + 22 + 2027 + 1 = 2051 → 8` | `7 + 1 = 8` | 8 |

Dezembro é 9 e janeiro seguinte é 8. Reduzir 12 a 3 daria `6 + 3 = 9` e `2052 → 9`. O dígito coincide. A trilha aceita guarda 12 e `2061`.

### Dias de dezembro de 2026

O Mês Pessoal é 9. A soma longa parte de 2061.

| Dia | Forma curta, só comparação | Soma longa | Dígito |
| --- | --- | --- | --- |
| 1 | `9 + 1 = 10 → 1` | `2062 → 10 → 1` | 1 |
| 2 | `11 → 2` | `2063 → 11 → 2` | 2 |
| 9 | `18 → 9` | `2070 → 9` | 9 |
| 10 | `19 → 10 → 1` | `2071 → 10 → 1` | 1 |
| 11 | `20 → 2` | `2072 → 11 → 2` | 2 |
| 13 | `22 → 4` | `2074 → 13 → 4` | 4 |
| 22 | `31 → 4` | `2083 → 13 → 4` | 4 |
| 24 | `33 → 6` | `2085 → 15 → 6` | 6 |
| 29 | `38 → 11 → 2` | `2090 → 11 → 2` | 2 |
| 30 | `39 → 12 → 3` | `2091 → 12 → 3` | 3 |
| 31 | `40 → 4` | `2092 → 13 → 4` | 4 |

31 de dezembro de 2026 é 4. 1.º de janeiro de 2027 é `2052 → 9`. A sequência não continua em 5.

`2026-02-29` não produz Dia Pessoal: não é data válida na ADR 0018. `2024-02-29` é data válida e entra como mês 2 e dia 29, sem cúspide especial.

A aplicação do artigo de Berzoti de 27 de julho a dezembro de 2026, com o Caminho 3, daria 7. Esse 7 não é o resultado. O resultado é 9.

### Trilha

| Caso | Regra registrada | Resultado | Vigente e cúspide |
| --- | --- | --- | --- |
| TC-PM-1987-2026-10 | Soma longa. Outubro entra como 10. O 16 segue | 7 | Não se determina. O campo não é preenchido |
| TC-PM-1987-2026-11 | Soma longa. Novembro entra como 11 | 8 | Não se determina. O campo não é preenchido |
| TC-PM-1987-2026-12 | Soma longa. Dezembro entra como 12, não como 3 | 9 | Não se determina. O campo não é preenchido |
| TC-PM-1987-2027-01 | Janeiro não continua a sequência de dezembro | 8 | Não se determina. O campo não é preenchido |
| TC-PD-1987-2026-12-02 | O 11 da forma curta segue para 2 | 2 | Não se determina. O campo não é preenchido |
| TC-PD-1987-2026-12-13 | O 22 da forma curta segue para 4. A soma longa passa por 13 | 4 | Não se determina. O campo não é preenchido |
| TC-PD-1987-2026-12-24 | O 33 da forma curta segue para 6. A soma longa passa por 15 | 6 | Não se determina. O campo não é preenchido |
| TC-PD-1987-2026-12-31 | O dia 31 entra inteiro | 4 | Não se determina. O campo não é preenchido |

## Resultados de P16

Aceitos em [0028](../decisions/0028-recorte-do-trimestre.md). Especificação documental. Nenhum número entrou no motor. O trimestre não tem dígito. Cada mês conserva o Mês Pessoal da ADR 0027. A pessoa escolhe o ano civil e um dos quatro períodos. A data atual não preenche a escolha. Não há vigente. Ano anterior ao nascimento não é oferecido. O ano de nascimento é oferecido, inclusive antes do aniversário.

### Períodos

| Índice | Meses civis | Números dos meses |
| --- | --- | --- |
| 1 | Janeiro, fevereiro, março | 1, 2, 3 |
| 2 | Abril, maio, junho | 4, 5, 6 |
| 3 | Julho, agosto, setembro | 7, 8, 9 |
| 4 | Outubro, novembro, dezembro | 10, 11, 12 |

Dezembro permanece 12 na trilha de cada Mês Pessoal. O índice 4 não soma 10, 11 e 12.

### `1987-01-22`, escolha explícita

O Ano Pessoal de 2026 é 6. Os meses de outubro, novembro e dezembro já estão aceitos em P15: 7, 8 e 9.

| Caso | Escolha | Meses | Dígitos | O que não é resultado |
| --- | --- | --- | --- | --- |
| TC-Q-1987-2026-4 | Quarto trimestre de 2026 | 10, 11, 12 | 7, 8, 9 | `7 + 8 + 9 = 24 → 6` |
| TC-Q-1987-2026-1 | Primeiro trimestre de 2026 | 1, 2, 3 | 7, 8, 9 | `2050 → 7`, `2051 → 8`, `2052 → 9`. A soma dos três dígitos não é gravada |
| TC-Q-1987-2027-1 | Primeiro trimestre de 2027 | 1, 2, 3 | 8, 9, 1 | Janeiro já aceito: `2051 → 8`. Fevereiro `2052 → 9`. Março `2053 → 10 → 1` |
| TC-Q-1987-1986-4 | Quarto trimestre de 1986 | Nenhum | Sem número | Ano anterior ao nascimento. A recusa é a da ADR 0026 |
| TC-Q-1987-1987-1 | Primeiro trimestre de 1987 | 1, 2, 3 | Oferecido | Inclui janeiro, antes do aniversário em 22 de janeiro. A janela é a da ADR 0027 |

Os dígitos de 1987 no primeiro trimestre desse ano de nascimento são `1 + 22 + 1987 + mês`. Janeiro: `2011 → 4`. Fevereiro: `2012 → 5`. Março: `2013 → 6`. São aplicações da ADR 0027. Não são número de trimestre.

Uma consulta cuja data corrente caia em outubro, novembro ou dezembro de 2026 continua sem trimestre até a pessoa escolher. A data corrente não preenche TC-Q-1987-2026-4.

### 15 de maio, escolha explícita em 2026

O Ano Pessoal aceito é 3. O segundo trimestre civil é abril, maio e junho: `2050 → 7`, `2051 → 8`, `2052 → 9`.

| Caso | O que a pessoa escolhe | Dígitos | Leitura rejeitada |
| --- | --- | --- | --- |
| TC-Q-MAY15-2026-2 | Segundo trimestre de 2026 | 7, 8, 9 | Três meses desde maio seriam 8, 9 e 1. Essa leitura não é o resultado |
| TC-Q-MAY15-2026-COMPRA | Nenhuma. Compra em março não escolhe período | Sem número de trimestre | Março, abril e maio, 6, 7 e 8, não formam um trimestre civil e não entram pela data de compra |

`7 + 8 + 9 = 24 → 6` não é gravado. Agosto de 2026, no terceiro trimestre, passa por 11 e fica 2, pela ADR 0027. O 11 não é resultado do trimestre.

### 29 de fevereiro

Para mês 2 e dia 29, o Ano Pessoal de 2026 é 5. O primeiro trimestre civil de 2026 é janeiro `2058 → 6`, fevereiro `2059 → 7` e março `2060 → 8`. Fevereiro permanece no primeiro trimestre. 2026 não é bissexto: `2026-02-29` não é data válida na ADR 0018 e não produz Dia Pessoal. Isso não move fevereiro. Em 2024, fevereiro também é o mês 2 do primeiro trimestre. Não há hora, fuso nem deslocamento para 1.º de março.

### Trilha

| Caso | Regra registrada | Resultado do trimestre | Vigente e seletor automático |
| --- | --- | --- | --- |
| TC-Q-1987-2026-4 | Três Meses Pessoais já aceitos. Sem soma | Os dígitos 7, 8 e 9, separados | Não se determina. A data atual não escolhe |
| TC-Q-1987-2026-1 | Três somas longas. Sem soma entre elas | Os dígitos 7, 8 e 9, separados | Não se determina. A data atual não escolhe |
| TC-Q-1987-1986-4 | Ano anterior ao nascimento | Sem número | Não se determina |
| TC-Q-MAY15-2026-2 | Trimestre civil. A janela desde o aniversário não entra | Os dígitos 7, 8 e 9, separados | Não se determina. Compra e aniversário não escolhem |
| TC-Q-FEB29-2026-1 | Fevereiro permanece no primeiro trimestre | Os dígitos 6, 7 e 8, separados | Não se determina. 29 de fevereiro não move o período |

## Inventário e redução dos três indicadores

Estes casos têm resultado esperado na especificação, pelas ADRs [0015](../decisions/0015-inventario-de-vogais.md) e [0016](../decisions/0016-reducao-expressao-alma-personalidade.md). A política é `mestre-11-22-33` sobre a soma integral. Nenhum deles entrou no motor. O status global continua `pending`.

A partição, quando Alma e Personalidade estão fechadas: soma original das vogais mais soma original das consoantes é a soma original da Expressão. TC-PARTITION.

### TC-VOWEL-SET

Depois da normalização:

- A, E, I, O, U são vogais. `Á`, `Ã`, `É`, `Í`, `Ó`, `Õ`, `Ú` e `Ü` herdam a classe da base.
- `Ç` é consoante, como C. `Ñ` é consoante, como N.
- W é consoante.
- Y não recebe classe automática.
- B, C, D, F, G, H, J, K, L, M, N, P, Q, R, S, T, V, X e Z são consoantes.
- H mudo, U de QU/GU, ditongo e dígrafo não ganham exceção.

### TC-HECTOR

`Héctor` normaliza para `HECTOR`. H mudo permanece.

| Indicador | Soma original | Resultado | Mestre |
| --- | --- | --- | --- |
| Expressão | 33 | 33 | 33, raiz 6 não aplicada |
| Alma | 11 | 11 | 11, raiz 2 não aplicada |
| Personalidade | 22 | 22 | 22, raiz 4 não aplicada |

11 + 22 = 33 nas somas originais. Com `mestre-11-22`, a Expressão passa a 6 e os outros dois resultados ficam. Com `plena`, os resultados são 6, 2 e 4. O caso distingue as três listas. O caso de referência não distingue.

### TC-HENRIQUE

`Henrique`. O U de `QUE` entra na Alma. O H entra na Personalidade.

| Indicador | Soma original | Resultado |
| --- | --- | --- |
| Expressão | 52 | 7 |
| Alma | 22 | 22, raiz 4 não aplicada |
| Personalidade | 30 | 3 |

`plena` mudaria só a Alma, de 22 para 4.

### TC-MARIA-JOSE

`Maria Jose`, também `María José` depois da normalização.

| Indicador | Soma original | Resultado |
| --- | --- | --- |
| Expressão | 37 | 10 → 1 |
| Alma | 22 | 22 |
| Personalidade | 15 | 6 |

As vogais de `MARIA` são 11 e as de `JOSE` são 11. Nenhum dos dois é o resultado. A Alma é a soma 22.

### TC-ANN

`Ann`.

| Indicador | Soma original | Resultado |
| --- | --- | --- |
| Expressão | 11 | 11, raiz 2 não aplicada |
| Alma | 1 | 1 |
| Personalidade | 10 | 1 |

`plena` muda a Expressão para 2. Alma e Personalidade permanecem 1. Os originais fecham: 1 + 10 = 11. Os resultados 1 e 1 não somam 11. A trilha guarda o original.

### TC-GARCIA-Y

`García y López` normaliza para `GARCIA Y LOPEZ`. A Expressão é 66 → 12 → 3 nas duas classes. 66 e 12 não são mestres. Alma e Personalidade não fecham sem a confirmação.

| Y confirmado | Alma | Personalidade |
| --- | --- | --- |
| Vogal | 29 → 11, raiz 2 não aplicada | 37 → 10 → 1 |
| Consoante | 22, raiz 4 não aplicada | 44 → 8 |

44 não é mestre em nenhuma das três listas. A conjunção espanhola não é classificada pelo sistema.

### TC-ED-LOPEZ

Ilustração `Ed Lopez`. Não é o caso de referência.

| Indicador | Soma integral | Proposta | Fronteira por palavra, recusada |
| --- | --- | --- | --- |
| Expressão | 38 | 11 | 2 |
| Alma | 16 | 7 | 7 |
| Personalidade | 22 | 22 | 4 |

Um teste que entregue Expressão 2 ou Personalidade 4 falha. Conservar 11, 22 e 33 não significa reduzir por palavra.

### TC-WYNN

`Wynn`. W permanece consoante. A Expressão é 22 nas duas classes.

| Y confirmado | Alma | Personalidade |
| --- | --- | --- |
| Vogal | 7 | 15 → 6 |
| Consoante | vazia | 22 |

O vazio da segunda linha não é preenchido com o W.

### TC-JOAO

`João` normaliza para `JOAO`. Vogais O, A e O somam 13 → 4. A consoante J soma 1. A Expressão é 14 → 5. O ditongo nasal não funde as duas vogais.

### TC-QUEVEDO

`Quevedo`. O U entra na Alma mesmo quando não soa. Vogais 19 → 10 → 1. 19 não para. Consoantes 16 → 7. 16 não para. Expressão 35 → 8.

### TC-FILHO

`Filho`. Consoantes F, L e H somam 17 → 8. LH não é uma letra. Vogais 15 → 6. Expressão 32 → 5.

### TC-CASTILLO

`Castillo`. Dois L. Expressão 28 → 10 → 1. O 10 fica na trilha e não é mestre. Vogais 16 → 7. Consoantes 12 → 3.

### TC-AGUERO

`Agüero` normaliza para `AGUERO`. O U do trema é vogal. Expressão 31 → 4. Alma 15 → 6. Personalidade 16 → 7.

### TC-EMPTY-VOWEL

Nome válido, classificação fechada, nenhuma vogal. O estado da Alma é `empty`.

| Entrada | Expressão | Alma | Personalidade |
| --- | --- | --- | --- |
| `B` | `calculated`, 2 | `empty` | `calculated`, 2 |
| `W` | `calculated`, 5 | `empty` | `calculated`, 5 |
| `Lynn`, Y consoante | `calculated`, 20 → 2 | `empty` | `calculated`, 20 → 2 |

`empty` não grava 0 nem 9. A soma da Personalidade, neste estado, é a soma da Expressão.

### TC-EMPTY-CONSONANT

| Entrada | Expressão | Alma | Personalidade |
| --- | --- | --- | --- |
| `A` | `calculated`, 1 | `calculated`, 1 | `empty` |
| `AEIOU` | `calculated`, 24 → 6 | `calculated`, 24 → 6 | `empty` |
| `Y` confirmado vogal | `calculated`, 7 | `calculated`, 7 | `empty` |

### TC-Y-PENDING

`Y` sem confirmação. A Expressão fica `calculated`, com resultado 7. Alma e Personalidade ficam `incomplete`. `incomplete` não é `empty`: o vazio só existe depois da classe. `Mary` sem classe segue a mesma regra. A Expressão de `Mary` fica `calculated`, 21 → 3. Alma e Personalidade não têm número.

### TC-KARMIC-NAME

Na soma integral do indicador, estes compostos seguem. Não viram resultado.

| Composto | Onde aparece | Passos |
| --- | --- | --- |
| 13 | Alma de `Ana-Maria`. Expressão da palavra `Costa` isolada | 13 → 4 |
| 14 | Expressão de `João`. Personalidade de `Conceição` | 14 → 5 |
| 16 | Personalidade de `Quevedo`. Alma de `Castillo`. Alma de `Ed Lopez` | 16 → 7 |
| 19 | Alma de `Quevedo`. Personalidade de `Yolanda` com Y consoante | 19 → 10 → 1 |

O 16 das vogais de `FABIO` é soma de palavra. A Alma do nome de referência é 30 → 3, não 16. Nenhum desses compostos é 11, 22 ou 33.

### TC-LATER-MASTER

Ilustração numérica, sem nome. A parada também ocorre quando o mestre aparece num passo posterior.

| Soma | `mestre-11-22-33` |
| --- | --- |
| 119 | 11, raiz 2 não aplicada |
| 589 | 22, raiz 4 não aplicada |
| 66 | 12 → 3, sem mestre |
| 44 | 8, sem mestre |

### TC-MASTER-GRID

Cada indicador tem um caso de resultado 11, um de 22 e um de 33. O mesmo nome não coloca os três indicadores no mesmo mestre: a soma original da Alma mais a da Personalidade é a Expressão.

| Resultado | Expressão | Alma | Personalidade |
| --- | --- | --- | --- |
| 11 | `Ann`, soma 11, raiz 2 não aplicada | `Héctor`, soma 11, raiz 2 não aplicada. `García y López` com Y vogal: 29 → 11 | `Bra`, TC-BRA |
| 22 | `Wynn`, soma 22, raiz 4 não aplicada | `Henrique` e `Maria Jose`, soma 22, raiz 4 não aplicada | `Héctor`, `O'Connor` e `Ed Lopez`, soma 22, raiz 4 não aplicada |
| 33 | `Héctor`, soma 33, raiz 6 não aplicada | `Biiio`, TC-BIIIO | `Rhqza`, TC-RHQZA |

`Bra`, `Biiio` e `Rhqza` são ilustrações de letras. Os nomes da proposta não produzem Personalidade 11, Alma 33 nem Personalidade 33. A conta foi conferida letra por letra. Não são o caso de referência.

### TC-BRA

Ilustração `Bra`. B2 R9 A1.

| Indicador | Soma original | Etapas | Resultado | Mestre |
| --- | --- | --- | --- | --- |
| Expressão | 12 | 12 → 3 | 3 | nenhum |
| Alma | 1 | já é dígito | 1 | nenhum |
| Personalidade | 11 | 11 | 11 | 11, raiz 2 não aplicada |

1 + 11 = 12.

### TC-BIIIO

Ilustração `Biiio`. B2 I9 I9 I9 O6. Os três I e o O permanecem quatro vogais.

| Indicador | Soma original | Etapas | Resultado | Mestre |
| --- | --- | --- | --- | --- |
| Expressão | 35 | 35 → 8 | 8 | nenhum |
| Alma | 33 | 33 | 33 | 33, raiz 6 não aplicada |
| Personalidade | 2 | já é dígito | 2 | nenhum |

33 + 2 = 35.

### TC-RHQZA

Ilustração `Rhqza`. R9 H8 Q8 Z8 A1. As quatro consoantes não formam um dígrafo e nenhuma é removida.

| Indicador | Soma original | Etapas | Resultado | Mestre |
| --- | --- | --- | --- | --- |
| Expressão | 34 | 34 → 7 | 7 | nenhum |
| Alma | 1 | já é dígito | 1 | nenhum |
| Personalidade | 33 | 33 | 33 | 33, raiz 6 não aplicada |

1 + 33 = 34.

### TC-PARTITION

Para cada nome fechado, a soma original da Alma mais a soma original da Personalidade é a soma original da Expressão. Lado vazio não entra como 0 gravado: o outro lado repete a Expressão. Enquanto um Y estiver sem classe, a identidade não é exigida.

| Nome | Alma | Personalidade | Expressão | Fecha |
| --- | --- | --- | --- | --- |
| `Fabio Santos Costa` | 30 | 23 | 53 | 30 + 23 = 53 |
| `Héctor` | 11 | 22 | 33 | 11 + 22 = 33 |
| `Ann` | 1 | 10 | 11 | 1 + 10 = 11 |
| `Ed Lopez` | 16 | 22 | 38 | 16 + 22 = 38 |
| `García y López`, Y vogal | 29 | 37 | 66 | 29 + 37 = 66 |
| `García y López`, Y consoante | 22 | 44 | 66 | 22 + 44 = 66 |
| `Wynn`, Y vogal | 7 | 15 | 22 | 7 + 15 = 22 |
| `Wynn`, Y consoante | `empty` | 22 | 22 | a Personalidade repete a Expressão |
| `A` | 1 | `empty` | 1 | a Alma repete a Expressão |
| `Mary` sem classe | `incomplete` | `incomplete` | 21 | a identidade não se exige |

Nomes compostos não são reduzidos por palavra. `Fabio Santos Costa` permanece 53, não 17. `Ana-Maria` tem Alma 13, e o 11 das vogais de `MARIA` não é o resultado. `Ed Lopez` tem Expressão 11 e Personalidade 22. A fronteira por palavra, recusada, daria 2 e 4. `Maria Jose` tem Alma 22, não a soma de dois 11 já reduzidos.

## Dependências dos casos

| Casos | O que a especificação afirma | O que ainda bloqueia o código |
| --- | --- | --- |
| TC-REF-NAME, TC-AGG | Expressão 53 → 8. Alma 30 → 3. Personalidade 23 → 5. A soma por palavra falha | O motor permanece `pending`. Estes números não estão implementados |
| TC-SURNAME, TC-PARTICLE | O nome completo inclui o que estiver nele. Os finais seguem `mestre-11-22-33` | O motor permanece `pending` |
| TC-Y-CONFIRM, TC-W, TC-EMPTY-VOWEL, TC-EMPTY-CONSONANT, TC-Y-PENDING | Classe, bloqueio, vazio, incompleto, W consoante e W = 5 | O motor permanece `pending`. O vazio e o incompleto já estão especificados |
| TC-Y-MARY, TC-Y-YOLANDA, TC-Y-LYNN, TC-GARCIA-Y, TC-WYNN | A classe vem da pessoa. Os valores e a redução estão especificados | O motor permanece `pending` |
| TC-HECTOR, TC-HENRIQUE, TC-MARIA-JOSE, TC-ANN, TC-ED-LOPEZ, TC-JOAO, TC-QUEVEDO, TC-FILHO, TC-CASTILLO, TC-AGUERO, TC-KARMIC-NAME, TC-LATER-MASTER, TC-MASTER-GRID, TC-BRA, TC-BIIIO, TC-RHQZA, TC-PARTITION | Resultado esperado da especificação, inclusive 11, 22 e 33 em cada indicador, compostos 13, 14, 16 e 19, vazio e partição | O motor permanece `pending`. Não autorizam código nesta fase |
| TC-FOLD, TC-CEDILLA, TC-TILDE, TC-SPACE, TC-HYPHEN, TC-APOS | A versão de cálculo e os dígitos do nome estão especificados. Em TC-APOS, a Personalidade é 22 | O motor permanece `pending` |
| TC-DROP | Descartar a letra acentuada não é a regra. O caminho aceito dobra o acento | Serve como teste negativo. Apagar `Á` daria Alma 29 → 11 |
| TC-REFUSE-SS, TC-REFUSE-FI, TC-REFUSE-O, TC-REFUSE-L, TC-REFUSE-AE, TC-REFUSE-WIDE, TC-REFUSE-ROMAN, TC-DIGIT, TC-NONLATIN, TC-EMPTY | Recusa, sem transliteração e sem NFKD | Nada, quanto à regra. O motor global continua `pending` |
| TC-RUN, TC-MASTER-BOUNDARY, TC-ED-LOPEZ | A soma por palavra e a parada no meio do nome falham. A soma única para em 11, 22 ou 33 | O motor permanece `pending` |
| TC-REF-DATE, TC-DATE-22, TC-DATE-33, TC-DATE-INCOMPLETE, TC-DATE-INVALID, TC-DATE-ORDER | A data segue a ADR 0018. O Caminho aceito é a coluna Componentes da ADR 0019. O Dia de Nascimento segue a ADR 0020 | O motor permanece `pending`. Estes números não estão implementados |
| TC-CYCLE-JAN, TC-CYCLE-OCT, TC-CYCLE-NOV, TC-CYCLE-DEC, TC-CYCLE-D11, TC-CYCLE-D29, TC-CYCLE-Y11, TC-CYCLE-Y22, TC-CYCLE-Y33, TC-CYCLE-13, TC-CYCLE-14, TC-CYCLE-16, TC-CYCLE-19 | Os três números seguem a ADR 0021. 11 e 22 permanecem. 33 no ciclo segue para 6. 13, 14, 16 e 19 não são resultado | O motor permanece `pending`. Estes números não estão implementados |
| TC-CYCLE-LP1 a TC-CYCLE-LP9, TC-CYCLE-LP11, TC-CYCLE-LP22, TC-CYCLE-LP33 | A duração é a tabela da ADR 0021. O Caminho 33 usa a extrapolação aprovada, `T = 30` | O motor permanece `pending`. A linha 33 não é célula de Decoz |
| TC-CYCLE-LP5, fronteiras de `1990-01-30` | A véspera permanece no ciclo anterior. O aniversário abre o ciclo novo. 1.º de janeiro não abre | O motor permanece `pending` |
| TC-CYCLE-LP6, `1984-02-29` | Ano bissexto usa 29 de fevereiro. Ano comum usa 1.º de março. 28 de fevereiro permanece no ciclo anterior | O motor permanece `pending`. A data 1.º de março é convenção aprovada, não frase de Decoz |
| TC-CYCLE-LP1, TC-CYCLE-LP2, TC-CYCLE-LP33, TC-CYCLE-LP6 | A trilha registra a regra de duração, `T` e o dia de calendário de cada fronteira | O motor permanece `pending`. Estes campos não estão implementados |
| TC-CYCLE-INCOMPLETE, TC-CYCLE-INVALID | Data incompleta ou inválida não gera ciclos nem `T`, e não invalida o nome | O motor permanece `pending` |
| TC-PIN-1984, TC-PIN-1949, TC-PIN-2002 | Os quatro números e as idades da fórmula seguem a ADR 0022. 11, 22 e 33 permanecem. A duração reduz o Caminho mestre. A ADR 0025 apresenta os marcos e não preenche vigente nem dia de transição | O motor permanece `pending`. Estes números não estão implementados. A ausência de 33 em P3 não é invariante |
| TC-CHAL-1987, TC-CHAL-1962, TC-CHAL-1936, TC-CHAL-1991, TC-CHAL-1984 | Os quatro números seguem a ADR 0023. 11, 22 e 33 são reduzidos antes da subtração. Zero é resultado. A ADR 0024 identifica o terceiro como principal e não preenche vigente nem idade | O motor permanece `pending`. Estes números não estão implementados |
| TC-PY-2026-MAY15, TC-PY-2026-APR12, TC-PY-1999-MAY12, TC-PY-2025-MAY15, TC-PY-1380-MAY14, TC-PY-6970-FEB27, TC-PY-1996-FEB08, TC-PY-2026-FEB29 | O dígito segue a soma integral da ADR 0026. 11, 22 e 33 não ficam. Não há vigente nem cúspide. Abreviar o ano não é o cálculo | O motor permanece `pending`. Estes números não estão implementados. A janela a partir do ano de nascimento é restrição de produto |
| TC-PM-1987-2026-10, TC-PM-1987-2026-11, TC-PM-1987-2026-12, TC-PM-1987-2027-01, TC-PD-1987-2026-12-02, TC-PD-1987-2026-12-13, TC-PD-1987-2026-12-24, TC-PD-1987-2026-12-31 | O dígito segue a soma longa da ADR 0027. Dezembro entra como 12. 11, 22 e 33 não ficam. Não há vigente nem cúspide. `2026-02-29` não produz número | O motor permanece `pending`. Estes números não estão implementados. A janela do ano é restrição de produto |
| TC-Q-1987-2026-4, TC-Q-1987-2026-1, TC-Q-1987-2027-1, TC-Q-1987-1987-1, TC-Q-MAY15-2026-2, TC-Q-FEB29-2026-1 | Três Meses Pessoais do trimestre civil escolhido, pela ADR 0028. Não há soma nem número trimestral. Fevereiro permanece no primeiro trimestre | O motor permanece `pending`. Estes agrupamentos não estão implementados. A data atual, o aniversário e a compra não escolhem o período |
| TC-Q-1987-1986-4, TC-Q-MAY15-2026-COMPRA | Ano anterior ao nascimento não é oferecido. Três meses desde a compra não são trimestre | O motor permanece `pending`. A recusa é de produto e de apresentação |
| Snapshot de P19 | Os campos obrigatórios estão decididos, inclusive a raiz não aplicada e a trilha dos Pináculos sem dia de transição | P20, o formato da versão, e a persistência |

P16 não tem resultado numérico próprio: a ADR 0028 agrupa três dígitos de Mês Pessoal e não os soma. P18 não tem texto. P14 tem o dígito do ano civil consultado, pela ADR 0026, e não tem vigente nem cúspide. P15 tem o dígito do mês civil e do dia civil, pela ADR 0027, e não tem vigente nem cúspide individual. P17 está resolvida na apresentação: os Desafios não têm vigente, pela ADR 0024, e os Pináculos não têm vigente, pela ADR 0025. P5, P6, P10, P11, P12, P13, P14, P15, P16 e P19 têm a regra e a trilha. P20 não tem o formato da versão.
