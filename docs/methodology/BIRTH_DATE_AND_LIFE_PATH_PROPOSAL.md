# Proposta — data de nascimento e Caminho de Vida

Status: **aceita em 2026-12-07**. Decisões [0018](../decisions/0018-data-de-nascimento.md) e [0019](../decisions/0019-caminho-de-vida.md). O motor permanece `pending`. Nenhum cálculo foi implementado. O status geral da metodologia não muda com este arquivo.

Os 15 itens do checklist foram aprovados. O corpo abaixo permanece como análise. A escolha aprovada é o gregoriano proléptico, a forma `YYYY-MM-DD`, o intervalo `0001`–`9999` e a montagem por componentes, com 11, 22 e 33 preservados no componente e no total. Soma de inteiros e soma de algarismos não são o cálculo. As contas conferidas continuam válidas.

## O que já está fechado

Este arquivo não reabre:

- A política `mestre-11-22-33` de Expressão, Alma e Personalidade. Ela vale só para esses três indicadores. [0016](../decisions/0016-reducao-expressao-alma-personalidade.md).
- Cada indicador declara a própria política. Não há preservação automática em toda etapa. [0011](../decisions/0011-reducao-por-indicador.md).
- O que fazer quando um mestre entra numa soma seguinte continua em aberto. Os três indicadores do nome não têm essa soma.
- 13, 14, 16 e 19 seguem reduzindo nos três indicadores do nome e não são capítulo do Mapa.
- Os estados `empty`, `incomplete`, `calculated` e `rejected` nomeiam Expressão, Alma e Personalidade. [0017](../decisions/0017-estados-dos-indicadores-do-nome.md). A data não herda esse vocabulário por este arquivo.

A soma integral do nome não escolhe a montagem da data. A fronteira da palavra foi recusada porque o nome é uma sequência de letras. Dia, mês e ano são três quantidades. Copiar a fronteira do nome para a data seria outra decisão, e ela não está tomada.

## P5. Data de nascimento

### Calendário gregoriano proléptico

A proposta usa o calendário gregoriano proléptico. A regra de bissexto do gregoriano vale para todo ano aceito, inclusive antes de 1582. Não há conversão a partir do calendário juliano, hebraico, islâmico, chinês ou de outro sistema. Não há acerto pelo lugar do nascimento.

A adoção civil não foi simultânea. Portugal e Espanha omitiram dez dias em outubro de 1582. A Inglaterra e as colônias americanas omitiram onze dias em setembro de 1752. A Rússia mudou em 1918. A Grécia, em 1923. O produto não tem o lugar como dado de cálculo. A proposta não codifica essas lacunas.

Consequência conferida: `1582-10-10` é uma data válida no gregoriano proléptico. Em Roma, Portugal e Espanha, esse dia civil não existiu. `1500-02-29` existiu no calendário juliano, porque 1500 é divisível por 4. No gregoriano proléptico, 1500 não é bissexto, e essa data é inválida. Quem tiver um registro juliano informa a data gregoriana que quer usar. O produto não converte.

De 1900 em diante, nos mercados já previstos, o registro civil e o gregoriano proléptico coincidem na regra de bissexto. A diferença fica nas datas históricas e nas lacunas locais.

O ano `0000` da ISO 8601 é o ano 1 antes da era comum, e seria bissexto nessa regra. Esta proposta o recusa, junto com anos negativos. Não é ano de registro civil de nascimento.

No MVP, o ano aceito vai de `0001` a `9999`, os dois incluídos. `0001-01-01` e `9999-12-31` estão dentro do intervalo, se o dia existir na regra proléptica. `0000` e qualquer ano acima de `9999` estão fora. Não há um segundo corte dentro de `0001`–`9999`.

### Representação interna

A forma interna é uma data ISO 8601, só a data: `YYYY-MM-DD`.

- Quatro dígitos no ano, hífen, dois dígitos no mês, hífen, dois dígitos no dia.
- Sem hora, sem minuto, sem segundo, sem fração e sem fuso.
- `1987-01-22T00:00:00-03:00` não é entrada de cálculo. Não se corta o horário para aproveitar a data, porque o fuso pode cair em outro dia.
- A frase de tela não é a fonte. Português e espanhol podem mostrar `22/01/1987`. O inglês dos Estados Unidos pode mostrar `01/22/1987`. Os dois textos representam `1987-01-22`.
- A ADR [0007](../decisions/0007-internacionalizacao-inicial.md) não trata de data. Esta proposta não escolhe biblioteca nem formato de rota.

`22/01/1987`, nos documentos anteriores deste repositório, continua significando dia 22, mês 1, ano 1987, agora escrito `1987-01-22`.

### Validação de data real

A data entra no cálculo quando `YYYY-MM-DD` é um dia real do gregoriano proléptico, com ano de `0001` a `9999`.

- O mês vai de 01 a 12.
- Abril, junho, setembro e novembro têm 30 dias. Os outros meses, fora fevereiro, têm 31.
- Fevereiro tem 28 dias, ou 29 no ano bissexto.
- Ano bissexto: divisível por 4. Se for divisível por 100, só é bissexto quando também for divisível por 400. A regra vale antes e depois de 1582.
- `2000-02-29` entra. `1900-02-29` não entra. `1500-02-29` não entra.
- Não há dia 00 nem mês 00.

Data impossível não é corrigida. `1987-04-31` não vira `1987-05-01`. `1900-02-29` não vira `1900-03-01`. `1987-01-32` não vira `1987-02-01`.

### Data incompleta

Falta um componente, ou a cadeia não tem a forma completa.

| Entrada | Classe nesta proposta |
| --- | --- |
| `1987-01`, `1987`, dia ausente, mês ausente ou ano ausente | Incompleta |
| `87`, `987` | Incompleta. Não é `1987` e não é `0087` |
| `1987-04-31`, `1900-02-29`, `1987-13-01` | Inválida. Os componentes vieram e não formam data |
| `1987-01-22T03:00:00-03:00` | Inválida como entrada de cálculo. Há horário ou fuso |

Ano com um, dois ou três dígitos não é expandido para o século 19 ou 20 e não ganha zeros à esquerda. `87` não vira `1987-01-22` nem `0087-01-22`.

`0087-01-22`, escrito com quatro dígitos, é o ano 87 do gregoriano proléptico. É outra data, não um atalho para 1987. O ano 87 está dentro do intervalo do MVP, `0001` a `9999`. A cadeia incompleta `87` não entra nesse intervalo por complemento.

### Efeito da falha

Data incompleta e data inválida não produzem número de data. Não produzem Caminho de Vida. Também não produzem dia, ciclo, pináculo, desafio, ano pessoal nem mês pessoal, porque essas fórmulas continuam sem definição e porque não há data utilizável.

A falha da data não apaga Expressão, Alma nem Personalidade. O nome e a data são entradas distintas. A recusa do nome continua sendo a da ADR 0012. A data não usa o estado `empty`. Esta proposta não altera a ADR 0017.

### O que o snapshot da data guardaria

Quando a data for aceita:

- a cadeia `YYYY-MM-DD`
- a confirmação de que o calendário foi o gregoriano proléptico
- a versão da metodologia, no formato que P20 ainda não definiu

A frase traduzida fica de fora da trilha. Data incompleta ou inválida guarda a tentativa e o motivo, sem número.

## P6. Caminho de Vida

Há mais de um procedimento publicado. O material público de Hans Decoz chama um deles de correto. Isso é a posição dessa escola. Não é consenso.

As três montagens abaixo estão no material do próprio Decoz, como métodos A, B e C do software. O texto didático dele apresenta o método A como o procedimento do Caminho de Vida e descreve B e C como contas que escondem o composto intermediário. Outras calculadoras publicam a soma de todos os algarismos e param em 11, 22 ou 33 no total.

### Relação matemática

D é o dia, M é o mês e A é o ano, já validados. s(n) é a soma dos algarismos decimais de n.

| Montagem | Valor de partida | Redução |
| --- | --- | --- |
| Inteiros | D + M + A | Soma de algarismos, com a lista de parada escolhida |
| Algarismos | s(D) + s(M) + s(A) | A mesma lista, sobre esse total |
| Componentes | r(D) + r(M) + r(A). Cada redução continua até 11, 22, 33 ou um dígito de 1 a 9. O valor em que parou entra na soma | A mesma parada, sobre a soma dos três |

Para todo inteiro positivo n, n e s(n) deixam o mesmo resto na divisão por 9. A diferença n − s(n) é múltiplo de 9. Por isso:

D + M + A e s(D) + s(M) + s(A) deixam o mesmo resto na divisão por 9.

As três montagens continuam procedimentos distintos. Resultado igual numa data não funde os procedimentos. A proposta de cálculo é a montagem por componentes. Inteiros e algarismos permanecem comparação.

Isso não torna as duas somas iguais. A soma dos inteiros pode ter transporte. s(D + M + A) não é, em geral, s(D) + s(M) + s(A).

`1973-11-29`: inteiros 29 + 11 + 1973 = 2013, e s(2013) = 6. Algarismos 2 + 9 + 1 + 1 + 1 + 9 + 7 + 3 = 33. 2013 e 33 deixam resto 6, e os valores são diferentes.

11 = 2 + 9, 22 = 4 + 18 e 33 = 6 + 27. Conservar um desses mestres, em vez da raiz, também soma um múltiplo de 9. A soma dos componentes reduzidos com essa lista fica no mesmo resto que as outras duas montagens.

Consequência, quando a lista de parada é exatamente 11, 22 e 33:

- O resultado de cada montagem é um dígito de 1 a 9, ou um mestre do mesmo resto.
- Resto 2 só pode aparecer como 11 ou como 2. Resto 4, como 22 ou 4. Resto 6, como 33 ou 6.
- Resto 1, 3, 5, 7 ou 8 só tem o dígito. Resto 0 aparece como 9.
- Duas montagens podem discordar. A discordância é o mestre contra a raiz dele.
- Duas montagens não podem mostrar mestres diferentes para a mesma data. 11 e 22 não têm o mesmo resto.
- As três montagens não podem produzir três resultados diferentes. No máximo há dois valores: o mestre e a raiz.
- Sem mestre nenhum, a lista vazia, as três montagens terminam no mesmo dígito. A preservação é a única fonte de resultado apresentado diferente.

Inteiros e algarismos, portanto, não são equivalentes sob a política que preserva 11, 22 e 33. São equivalentes na redução plena, sem mestre.

Quando o resto é 1, 3, 5, 7, 8 ou 0, inteiros e algarismos já terminam no mesmo dígito, mesmo com a lista de mestres. Quando o resto é 2, 4 ou 6, podem os dois parar no mestre, os dois cair na raiz, ou um parar e o outro cair.

| Data | Inteiros | Algarismos | Leitura |
| --- | --- | --- | --- |
| `1900-01-09` | 9 + 1 + 1900 = 1910 → 11 | 20 → 2 | um para em 11, o outro cai em 2 |
| `1900-01-29` | 29 + 1 + 1900 = 1930 → 13 → 4 | 22 | um para em 22, o outro cai em 4 |
| `1973-11-29` | 2013 → 6 | 33 | um para em 33, o outro cai em 6 |
| `2006-03-29` | 29 + 3 + 2006 = 2038 → 13 → 4 | 22 | 22 contra 4 |
| `1987-01-22` | 2010 → 3 | 30 → 3 | o resto não admite mestre. Coincidem |
| `1949-05-15` | 1969 → 25 → 7 | 34 → 7 | o dígito coincide. Os compostos são 25 e 34 |

Entre 1900-01-01 e 2026-12-31, toda data gregoriana válida foi conferida com essa lista. Nenhuma produziu três resultados diferentes. Em 7725 datas, inteiros e algarismos divergiram. A conferência ilustra o argumento do resto. Não é regra do produto.

### Três montagens

Os componentes são o dia, o mês e o ano, já validados.

| Montagem | Procedimento | O que a escola faz com ela |
| --- | --- | --- |
| Componentes | Reduzir dia, mês e ano, cada um até um dígito ou até um mestre da lista daquela escola. Somar os três resultados. Reduzir o total com a mesma lista | Método A de Decoz. Ele liga essa ordem aos três ciclos de período: mês, dia e ano. Fontes secundárias também atribuem a redução separada a Matthew Oliver Goodwin, *Numerology: The Complete Guide*, 1981. Esta proposta não releu o livro. A leitura já registrada neste repositório é que Goodwin conserva 11 e 22 |
| Inteiros | Somar dia + mês + ano como inteiros. Reduzir esse total | Método B de Decoz. O ano de quatro dígitos domina a soma |
| Todos os algarismos | Somar cada algarismo da data e reduzir o total | Método C de Decoz. É também o procedimento publicado por calculadoras que não separam os componentes |

Decoz, no texto atual de worldnumerology.com, não reduz 11, 22 nem 33 durante o Caminho de Vida. 44 e os demais pares seguem. 13, 14, 16 e 19 são, para ele, dívidas cármicas escritas junto do dígito. O Mapa deste produto não tem esses capítulos. O composto pode ficar na trilha sem virar tema.

### A data de referência não distingue

Dia 22, mês 1, ano 1987. Ano: 1 + 9 + 8 + 7 = 25; 2 + 5 = 7. 25 não é mestre.

| Montagem | Conta | Resultado se 11, 22 e 33 param | Resultado se nada para |
| --- | --- | --- | --- |
| Componentes, dia 22 conservado | 22 + 1 + 7 = 30; 3 + 0 = 3 | 3 | 3 |
| Componentes, dia 22 reduzido antes | 4 + 1 + 7 = 12; 1 + 2 = 3 | 3 | 3 |
| Inteiros | 22 + 1 + 1987 = 2010; 2 + 0 + 1 + 0 = 3 | 3 | 3 |
| Todos os algarismos | 2 + 2 + 0 + 1 + 1 + 9 + 8 + 7 = 30; 3 + 0 = 3 | 3 | 3 |

O dígito 3 se repete. O dia continua podendo ser 22 ou 4. Essa escolha é P10. Ela não fica decidida porque o Caminho deu 3.

### Política proposta para os componentes

Esta política é candidata só do Caminho de Vida. A política aceita de Expressão, Alma e Personalidade reduz uma soma integral e não tem etapa de componente. Os mesmos três números podem aparecer nas duas listas. A operação não é a mesma. A ADR 0016 não autoriza esta seção.

Sobre uma data já aceita, com ano de `0001` a `9999`:

1. Reduzir o dia até encontrar 11, 22, 33 ou um único algarismo de 1 a 9. Enquanto o valor for maior que 9 e não for 11, 22 nem 33, substituí-lo pela soma dos algarismos. A redução não para em 10, 12, 13, 14, 16, 19 nem em outro inteiro.
2. Reduzir o mês pela mesma regra, até 11, 22, 33 ou um único algarismo.
3. Reduzir o ano pela mesma regra, até 11, 22, 33 ou um único algarismo.
4. O resultado preservado de cada componente entra na soma final com o próprio valor. Dia que parou em 22 contribui com 22. Dia que parou em 4 contribui com 4. A raiz 2, 4 ou 6 não substitui esse valor.
5. Somar os três valores preservados. Essa soma é a soma intermediária.
6. Reduzir a soma intermediária pela mesma regra, até 11, 22, 33 ou um único algarismo.
7. Se o resultado for 11, 22 ou 33, ele é o Caminho proposto e o mestre. A raiz fica registrada e não é aplicada.
8. Se o resultado for um dígito de 1 a 9, ele é o Caminho proposto. Não há mestre.
9. 10, 12, 13, 14, 16, 19, 44 e qualquer outro inteiro fora de 11, 22 e 33 seguem. Ficam na trilha. Não viram capítulo do Mapa.

A trilha do Caminho, quando a data foi aceita, guarda estes campos separados:

- os componentes originais: dia, mês e ano de calendário
- a redução do dia, com cada etapa
- a redução do mês, com cada etapa
- a redução do ano, com cada etapa
- a soma intermediária, feita com os três valores preservados
- as etapas da redução final, a partir dessa soma
- o resultado
- a raiz não aplicada, quando o resultado for 11, 22 ou 33

`2005-11-29`, conferida na tabela desta seção, preenche a trilha assim: originais 29, 11 e 2005; reduções 29 → 11, 11, e 2005 → 7; soma intermediária 29; etapa final 29 → 11; resultado 11; raiz 2 não aplicada. Inteiros e algarismos não entram nessa trilha. Em `1948-11-22`, a soma intermediária é 55 e as etapas finais são 55 → 10 → 1. O resultado é 1.

O que cada componente pode ser, dentro de `0001`–`9999`:

| Componente | Mestre possível na própria redução | Limite |
| --- | --- | --- |
| Dia | 11 e 22, também o dia de calendário 11 ou 22 | O dia máximo é 31. 33 não ocorre. 29 para em 11. 19 segue 10 → 1 |
| Mês | 11 | Só novembro. Dezembro é 12 → 3. Outubro é 10 → 1. 22 e 33 não ocorrem |
| Ano | 11 e 22 em anos reais de nascimento | Até 2999, a maior soma de algarismos é 1999 = 28. 33 não ocorre como ano nessa faixa. 33 como componente exigiria soma 33, em anos como 6999 |

33 aparece na soma dos três componentes, como em `2018-11-29`, ou na soma de algarismos, como em `1973-11-29`. Não aparece como dia nem como mês.

### Mais de um componente mestre

| Data | Dia | Mês | Ano | Soma | Resultado proposto |
| --- | --- | --- | --- | --- | --- |
| `2005-11-29` | 29 → 11 | 11 | 2005 → 7 | 11 + 11 + 7 = 29 → 11 | 11. Dois mestres, e o total também |
| `1994-11-22` | 22 | 11 | 1994 → 5 | 22 + 11 + 5 = 38 → 11 | 11. Dois mestres de calendário |
| `2018-11-11` | 11 | 11 | 2018 → 11 | 11 + 11 + 11 = 33 | 33. Três mestres |
| `2018-11-29` | 29 → 11 | 11 | 2018 → 11 | 11 + 11 + 11 = 33 | 33. Três mestres |
| `1948-11-22` | 22 | 11 | 1948 → 22 | 22 + 11 + 22 = 55 → 10 → 1 | 1. Três mestres, e o total não é mestre |
| `2009-11-22` | 22 | 11 | 2009 → 11 | 22 + 11 + 11 = 44 → 8 | 8. Três mestres, total 8 |

`1948-11-22` mostra que vários mestres nos componentes não produzem um mestre final.

### Resultado final 11, 22 ou 33

| Data | Conta dos componentes | Final | Inteiros | Algarismos |
| --- | --- | --- | --- | --- |
| `1950-01-04` | 4 + 1 + 6 = 11 | 11 | 1955 → 20 → 2 | 20 → 2 |
| `2004-01-22` | 22 + 1 + 6 = 29 → 11 | 11 | 2027 → 11 | 11 |
| `1988-11-03` | 3 + 11 + 8 = 22 | 22 | 2002 → 4 | 31 → 4 |
| `2006-03-29` | 11 + 3 + 8 = 22 | 22 | 2038 → 13 → 4 | 22 |
| `2018-11-29` | 11 + 11 + 11 = 33 | 33 | 2058 → 15 → 6 | 24 → 6 |

O 22 final dos componentes só ocorre quando a soma dos três já é 22. Entre 1 e 55, nenhum outro total dessa soma tem 22 numa etapa seguinte. O 33 final só ocorre quando a soma já é 33. O 11 final também ocorre quando a soma é 29, 38 ou 47, porque essas somas caem em 11. `2005-11-29` é o caso 29. `1994-11-22` é o caso 38.

### Compostos 13, 14, 16 e 19

Na política proposta, esses valores não param. O resultado é o dígito seguinte. O composto fica na trilha e não vira capítulo.

| Data | Soma dos componentes | Final dos três métodos |
| --- | --- | --- |
| `1997-01-04` | 4 + 1 + 8 = 13 → 4 | 4, 4 e 4 |
| `1997-01-05` | 5 + 1 + 8 = 14 → 5 | 5, 5 e 5 |
| `1949-05-15` | 6 + 5 + 5 = 16 → 7 | 7, 7 e 7. Inteiros mostram 25. Algarismos mostram 34 |
| `2008-09-09` | 9 + 9 + 1 = 19 → 1 | 1, 1 e 1 |
| `2016-01-09` | 9 + 1 + 9 = 19 → 1 | 1 nos três. Os algarismos também somam 19 |

### Os três métodos na mesma data

A lista de parada, nas três colunas, é 11, 22 e 33.

| Data | Componentes | Inteiros | Algarismos |
| --- | --- | --- | --- |
| `1950-01-04` | 11 | 2 | 2 |
| `1980-01-03` | 4 | 22 | 22 |
| `1988-11-03` | 22 | 4 | 4 |
| `1973-11-29` | 6 | 6 | 33 |
| `2018-11-29` | 33 | 6 | 6 |
| `1997-03-29` | 22 | 4 | 4 |
| `2006-03-29` | 22 | 4 | 22 |
| `1900-01-09` | 11 | 11 | 2 |
| `1900-01-29` | 4 | 4 | 22 |
| `2005-11-29` | 11 | 11 | 2 |
| `1988-01-20` | 11 | 11 | 11 |
| `1994-11-22` | 11 | 11 | 11 |
| `1987-01-22` | 3 | 3 | 3 |
| `1949-05-15` | 7 | 7 | 7 |
| `1983-11-22` | 9 | 9 | 9 |
| `1948-11-22` | 1 | 1 | 1 |

`2006-03-29` separa os três papéis sem produzir três números: componentes e algarismos param em 22, inteiros caem em 4. `1987-01-22` coincide nos três e não escolhe método. `1949-05-15` coincide no dígito 7 e separa os compostos 16, 25 e 34.

Se a lista do Caminho for só 11 e 22, `2018-11-29` segue de 33 para 6 nas três montagens. A trilha dos componentes ainda mostra 33, e a dos algarismos mostra 24. `1950-01-04` continua 11 contra 2.

A redução plena, sem mestre, faz as três colunas de cada linha caírem na raiz. `1950-01-04` fica 2. `2018-11-29` fica 6. `1987-01-22` continua 3.

### O que cada escolha faz ao resultado

| Escolha | Vantagem | Limitação |
| --- | --- | --- |
| Componentes, parando em 11, 22 e 33 | É o método A publicado por Decoz. O mestre do dia, do mês ou do ano entra na soma. 04/01/1950 fica 11. 29/11/2018 fica 33 | 03/01/1980 fica 4, e a soma de algarismos dessa data é 22. 29/11/1973 fica 6, e a soma de algarismos é 33. A justificativa dos “três ciclos” antecipa P11, que continua sem fórmula |
| Componentes, parando só em 11 e 22 | Cobre o par de mestres mais antigo. 33 vai para a trilha e o resultado vira 6 | 29/11/2018 deixa de ser 33. A Expressão já pode mostrar 33 no mesmo relatório, se o nome produzir 33. São indicadores diferentes, e a diferença precisa ser consciente |
| Todos os algarismos, mestres só no total | Uma fronteira só, parecida com a soma integral do nome. 03/01/1980 fica 22. 29/11/1973 fica 33 | 04/01/1950 fica 2. O 11 dos componentes desaparece. A soma integral do nome não é argumento suficiente: a ADR 0011 manda cada indicador declarar a própria fronteira |
| Inteiros dia + mês + ano | Está documentado como método B | O ano de quatro dígitos domina a soma. Não equivale aos algarismos quando há mestre: `2006-03-29` fica 4 nos inteiros e 22 nos algarismos. `1950-01-04` fica 2. `2018-11-29` fica 6 |
| Redução plena, sem mestre | O resultado é um dígito de 1 a 9 em qualquer montagem. As montagens deixam de discordar do dígito | Some 11, 22 e 33 do Caminho. A data de referência continuaria 3, e as datas da tabela perderiam o mestre |

Preservar o mestre no componente significa somar 11, 22 ou 33, não a raiz 2, 4 ou 6. Essa é a pendência de P4 aplicada a este indicador. Aprovar isso no Caminho de Vida não aprova a mesma carga em pináculo, desafio, ano pessoal nem mês pessoal.

## Relação com os outros indicadores

Nenhuma fórmula abaixo fica definida.

O Caminho de Vida, se seguir os componentes, passa a ter três números reduzidos: mês, dia e ano. Várias escolas reutilizam esses números. Reutilizá-los aqui seria outra aprovação.

| Indicador | O que a decisão do Caminho de Vida mexe | O que continua para a pendência própria |
| --- | --- | --- |
| P10. Dia de nascimento | O dia 11 ou 22 pode entrar na soma do Caminho já conservado. O dia 29 vira 11 só depois da redução do componente | O número exibido pode ser o dia de calendário, de 1 a 31, ou o dia já reduzido. 22/01/1987 mostra a bifurcação: 22 ou 4. O Caminho 3 não escolhe |
| P11. Ciclos de vida | Decoz identifica mês, dia e ano reduzidos com os três ciclos de período, e por isso soma o Caminho nessa ordem. Há outra literatura em que a duração do ciclo sai do Caminho | Quantos ciclos, o que significam, quando começam e se usam o mestre ou a raiz. Adotar a montagem por componentes não cria esses ciclos |
| P12. Pináculos | Escolas somam pares entre mês, dia e ano. Se o componente guardou 22, a soma seguinte muda se carregar 22 ou 4. A idade de troca, em várias escolas, usa um dígito derivado do Caminho | Quantos pináculos, a expressão, as idades e se o mestre entra na soma. P4 continua aberto nesse ponto |
| P13. Desafios | Escolas subtraem componentes. 22 − 11 e 4 − 2 não são a mesma diferença. Há texto de Decoz em que o mestre é reduzido antes do desafio, o inverso da soma do Caminho | Quantos desafios, a expressão e o resultado 0. Zero de uma subtração não é o estado `empty` do nome |
| P14. Ano pessoal | O procedimento usual junta dia, mês e um ano civil, e várias escolas reduzem até um dígito, sem parar em mestre, porque o ciclo anda de 1 a 9 | A fórmula, a lista de parada e o marco da virada: 1º de janeiro ou aniversário |
| P15. Mês pessoal | Depende do ano pessoal e de um índice de mês | A fórmula e se o mês numerológico segue o calendário civil ou o aniversário |

P16, o recorte do trimestre, e P17, a vigência, continuam intocados. P18 continua editorial.

## Recomendação

A recomendação foi aceita em 2026-12-07, nas decisões [0018](../decisions/0018-data-de-nascimento.md) e [0019](../decisions/0019-caminho-de-vida.md). O texto abaixo é o que foi submetido.

Para P5:

- Calendário gregoriano proléptico, sem conversão e sem lacunas locais.
- Forma interna `YYYY-MM-DD`, sem hora e sem fuso.
- `1987-01-22` é a data de referência. A frase de tela não é a fonte.
- Data incompleta e data inválida não produzem número e não são consertadas.
- No MVP, o ano aceito vai de `0001` a `9999`, inclusive.
- Ano com menos de quatro dígitos não é expandido nem completado com zeros.
- Ano `0000`, anos negativos e anos acima de `9999` ficam de fora.
- 29 de fevereiro só no ano bissexto da regra proléptica.
- A recusa da data não recusa o nome.
- A data aceita guarda `YYYY-MM-DD` e o calendário. A trilha do Caminho é a lista de P6.

Para P6:

- Montagem por componentes, distinta da soma de inteiros e da soma de algarismos. As outras duas ficam como comparação.
- Cada componente é reduzido até 11, 22, 33 ou um único algarismo. O total é reduzido pela mesma regra.
- O resultado preservado de cada componente entra na soma intermediária com o próprio valor.
- A trilha guarda, em separado, os componentes originais, a redução de cada um, a soma intermediária, as etapas da redução final e o resultado. Se o resultado for mestre, guarda também a raiz não aplicada.
- A lista proposta é 11, 22 e 33 em cada componente e no total. 33 entra como item próprio, porque 11 e 22 não o implicam, e porque a ADR 0016 não transfere a política do nome.
- 13, 14, 16, 19, 10, 12 e qualquer outro inteiro seguem. Ficam na trilha. Não viram capítulo.
- Inteiros e algarismos ficam de fora. Sob esta lista de mestres eles não são equivalentes: discordam como mestre contra raiz, e não produzem um terceiro resultado.
- Essa política não se estende a P10–P15.

O motivo da montagem por componentes é o uso publicado dessas três unidades como a entrada do Caminho. A soma dos inteiros mistura o valor posicional do ano. A soma de todos os algarismos é uma alternativa séria. Em `1950-01-04` os componentes ficam 11 e as outras duas montagens ficam 2. Em `1980-01-03` os componentes ficam 4 e as outras duas ficam 22. A soma integral já aceita no nome não decide essa fronteira. Inteiros e algarismos também não são um método só: em `2006-03-29` os algarismos param em 22 e os inteiros caem em 4.

O motivo de incluir 33 é o texto atual de Decoz sobre o Caminho e o fato de o mesmo relatório já poder mostrar 33 na Expressão. O motivo de não tratar isso como consequência automática é a ADR 0016. Quem aprovar só 11 e 22 precisa saber que 29/11/2018 fica 6, com 33 na trilha.

## Checklist aprovado em 2026-12-07

1. O calendário do cálculo é o gregoriano proléptico, sem conversão e sem lacunas locais.
2. A forma interna é `YYYY-MM-DD`, sem hora e sem fuso.
3. `1987-01-22` é dia 22, mês 1, ano 1987. A frase exibida não entra no cálculo.
4. Data incompleta não gera número.
5. Data inválida não é corrigida e não gera número.
6. No MVP, o ano aceito vai de `0001` a `9999`, inclusive. Ano `0000`, anos negativos e anos acima de `9999` ficam de fora.
7. Ano com menos de quatro dígitos não é expandido nem completado com zeros.
8. A recusa da data não recusa os indicadores do nome.
9. O cálculo proposto é a montagem por componentes. Soma de inteiros e soma de algarismos permanecem procedimentos distintos e não são o cálculo.
10. Cada componente é reduzido até encontrar 11, 22, 33 ou um único algarismo. A soma intermediária é reduzida pela mesma regra.
11. O resultado preservado de cada componente entra na soma final com o próprio valor. A raiz não o substitui. Isso não vale para pináculo, desafio, ano pessoal nem mês pessoal.
12. 11, 22 e 33 são a lista de parada deste indicador. Esta lista não é a política já aceita do nome.
13. A trilha guarda, em separado, os componentes originais, a redução de cada um, a soma intermediária, as etapas da redução final e o resultado. A raiz não aplicada entra quando o resultado for 11, 22 ou 33.
14. 13, 14, 16 e 19 ficam na trilha e não viram capítulo do Mapa.
15. P10, P11, P12, P13, P14 e P15 continuam sem fórmula.

## Fora desta proposta

- Implementar cálculo ou liberar o motor.
- Criar ADR aceita.
- Mudar `METHODOLOGY_STATUS`.
- Definir dia de nascimento, ciclos, pináculos, desafios, ano pessoal, mês pessoal, trimestre, vigência ou interpretação.
- Alterar a ADR 0016 ou a ADR 0017.
