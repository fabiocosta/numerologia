# Proposta — Mês Pessoal e Dia Pessoal

Versão: 0.2

Status: **aprovada em 07/12/2026**. O usuário aprovou a versão 0.2 integralmente. A formalização é a ADR [0027](../decisions/0027-mes-pessoal-e-dia-pessoal.md). O texto abaixo permanece o histórico dessa aprovação. Não altera as ADRs anteriores. Nenhum código ou cálculo foi implementado. O motor permanece `pending`. O status geral da metodologia não muda com este arquivo.

Referência metodológica principal: Hans Decoz.

Referência comparativa: Roberto Machado/ABRAN.

Escopo: MVP do Mapa Numerológico Integral. P15. Não antecipa P16, P18 nem P20.

Consulta das páginas atuais: 07/12/2026.

## 1. Objetivo e escopo

Definir, para aprovação humana posterior, a fórmula candidata e a política de apresentação do Mês Pessoal e do Dia Pessoal.

A proposta usa o Ano Pessoal já aceito na ADR [0026](../decisions/0026-ano-pessoal.md) quando a conta de Decoz depende dele. Não reabre essa ADR. Também não copia, por presunção, a política de vigente e de cúspide: a recomendação de apresentação se apoia nas páginas de mês e de dia, e continua sujeita a aprovação própria.

## 2. Fontes e hierarquia

| Fonte | Classe | Uso nesta proposta |
| --- | --- | --- |
| https://www.worldnumerology.com/do-your-own-reading/ | Primária. Lida em 07/12/2026 | Soma longa do mês e do dia, com alternativa de somar o mês ao Ano Pessoal e o dia ao Mês Pessoal |
| https://www.worldnumerology.com/personal-numerology-forecast/ | Primária. Lida em 07/12/2026 | Mês = Ano Pessoal + mês civil. Cúspide mensal ligada ao dia de nascimento, sem data exata. Descontinuidade de dezembro para janeiro |
| https://www.worldnumerology.com/free-forecasts/monthly-numerology-forecast.html | Primária. Lida em 07/12/2026 | Outubro não está nesta página. Novembro entra como 11. O 11 do ano não fica. Dezembro e janeiro seguintes não continuam a sequência |
| https://www.worldnumerology.com/free-forecasts/daily-number-forecast/ | Primária. Lida em 07/12/2026 | Outubro entra como 10. O dia entra inteiro. 31 de janeiro e 1.º de fevereiro não continuam a sequência |
| Página de procedimentos do software e página do Número de Sol | Primárias já lidas em 07/12/2026 na investigação de P14. Não foram reabertas nesta etapa | Confirmam mês = Ano Pessoal + mês civil, e dia = Sol + ano + mês + dia. Não substituem as quatro páginas acima |
| Hans Decoz e Tom Monte, *Numerology: Key to Your Inner Self*, Perigee, 2002, capítulo 6, pp. 188–191 | Não consultada | Não há exemplar nesta etapa. Nenhuma frase dessas páginas é tratada como conferida |
| Roberto Machado, *Numerologia Pitagórica*, 6.ª edição, 2014 | Comparativa. Transcrição já usada no projeto. Impresso não cotejado | A lista de siglas traz Ano Pessoal e não traz Mês Pessoal nem Dia Pessoal. Nenhuma fórmula desses dois indicadores foi encontrada |
| Carlos José Berzoti, dois artigos no site da ABRAN. Títulos, URLs e datas visíveis na seção 4. O ano de publicação não aparece na página | Complementar. Autoria individual. Membro da ABRAN. Não são o manual de Machado nem deliberação identificada da associação | Duas fórmulas mensais diferentes entre si. Não estabelecem o Dia Pessoal. Não entram na candidata |

## 3. Evidências Decoz

### Mês Pessoal

A página de leitura publica a soma longa e a forma curta. Para 15 de maio, fevereiro de 2026:

`5 + 15 + 2026 + 2 = 2048 = 14 = 5`

A alternativa publicada é somar o mês civil ao Ano Pessoal. O Ano Pessoal dessa data, na mesma página, é 3. `3 + 2 = 5`.

A página de previsão repete: o Mês Pessoal é o mês civil somado ao Ano Pessoal. O exemplo de janeiro, para um Ano Pessoal 8, é `8 + 1 = 9`.

A página mensal, para nascimento em 5 de maio, ano 2026:

- Sol `5 + 5 = 10 → 1`.
- Ano Pessoal `1 + 2026 = 2027 → 11 → 2`.
- Novembro `11 + 2 = 13 → 4`.

A frase que acompanha o 11 é explícita: embora 11 seja número mestre, não é reconhecido como tal nos números de Ano Pessoal, Mês Pessoal e Dia Pessoal.

Outubro, na página diária, entra como 10: Ano Pessoal 4 + 10 = 14 → 5. Não é reduzido a 1 antes da soma exibida.

Dezembro, na mesma página mensal, é descrito como a soma de 3, redução de 12 antes da soma, com o Ano Pessoal 2, resultando 5. Somar 12 também dá 14 → 5. Os dígitos finais coincidem. As trilhas intermediárias diferem: a frase usa `3 + 2`, e novembro, na mesma página, usa `11 + 2`. Outubro e novembro, nas páginas consultadas, entram inteiros. A página de dezembro não declara uma segunda regra. A trilha canônica proposta, na seção 6, usa 12. Essa escolha é convenção do projeto para a soma longa. Não se afirma que todas as páginas consultadas escrevem dezembro como 12.

### Dia Pessoal

A página de leitura, para 3 de fevereiro de 2026 e nascimento em 15 de maio:

`5 + 15 + 2026 + 2 + 3 = 2051 = 8`

A alternativa é somar o dia ao Mês Pessoal. O mês é 5. `5 + 3 = 8`. O dia 3 entra inteiro.

A página diária publica os quatro passos: Sol, Ano Pessoal, Mês Pessoal, Dia Pessoal. O passo do dia é Mês Pessoal + dia civil. Exemplo: mês 5 + dia 12 = 17 → 8. A fórmula reunida é mês de nascimento + dia de nascimento + ano corrente + mês corrente + dia corrente.

O dia 31 entra inteiro: Mês Pessoal 4 + 31 = 35 → 8. O texto diz que 1.º de fevereiro não seria 9. Fevereiro é mês 5, e `5 + 1 = 6`.

A mesma página diz que um dia 7 vindo de 16 não tem o mesmo efeito de um dia 7 vindo de 25. Isso é camada interpretativa do produto de previsão. O número chamado Personal Day, nos exemplos, é o dígito. O composto 16 ou 25 não é declarado resultado mestre. A redação desse efeito fica em P18.

### Cúspide

Há duas informações distintas.

A primeira é geral. A página de previsão descreve uma sobreposição nas extremidades do ciclo mensal, como no Ano Pessoal. O texto liga essa sobreposição ao dia de nascimento, não ao mês de nascimento. Não há hora nem fuso.

A segunda é o cálculo individualizado de uma cúspide. As páginas consultadas não dão duração, data de transição nem fórmula que converta o dia de nascimento numa data. Não há, portanto, cálculo individualizado disponível na fonte. Esta proposta não inventa duração nem data.

Os Dias Pessoais são descritos como o mesmo padrão de 1 a 9, em espiral dentro do mês. A página não publica uma cúspide diária com data própria. A transição aritmética mostrada é a do calendário: o último dia de um mês e o primeiro do seguinte não continuam a sequência, porque o Mês Pessoal mudou.

### Dezembro e janeiro

Para o exemplo da página mensal, dezembro de 2026 é Ano Pessoal 2 e Mês Pessoal 5. Janeiro de 2027 é Ano Pessoal 3 e Mês Pessoal 4. A página explica a queda: dezembro soma 3 ao ano 2, e janeiro soma 1 ao ano 3. A sequência mensal não atravessa o ano civil somando mais um.

A página também diz que o ano de nascimento nunca entra no Ano Pessoal, no Mês Pessoal nem no Dia Pessoal.

## 4. Evidências Machado/ABRAN

Na transcrição da 6.ª edição de 2014, a lista de siglas do mapa inclui `AP = Ano pessoal` e não inclui sigla de Mês Pessoal nem de Dia Pessoal. As passagens do Ano Pessoal, já usadas em P14, não trazem a conta do mês nem a do dia. O impresso não foi cotejado. A lacuna fica registrada. Nenhuma fórmula é inventada para preenchê-la.

Dois artigos de Carlos José Berzoti foram lidos no site da ABRAN em 07/12/2026. O autor se apresenta como membro da associação. Os textos não são atribuídos a Roberto Machado e não são uma deliberação identificada da ABRAN. O ano de publicação não aparece na página. Essa ausência fica registrada. Não se completa a referência com ano, volume ou editora.

1. Carlos José Berzoti. «Previsões Numerológicas Mensais: O Que Revela Para Você?». Data visível: 29 de junho. Ano ausente. https://www.abran.com.br/post/previs%C3%B5es-numerol%C3%B3gicas-mensais-o-que-revela-para-voc%C3%AA

A conta reduz os algarismos do dia e do mês de nascimento, soma o mês atual e o ano reduzido, e reduz de novo. O exemplo 15/08, março de 2024, dá 7. Não usa o Caminho de Vida. Não estabelece o Dia Pessoal.

2. Carlos José Berzoti. «Previsões Numerológicas Mensais: Entenda como o numeróscopo mensal pode transformar seu mês». Data visível: 27 de julho. Ano ausente. https://www.abran.com.br/post/previs%C3%B5es-numerol%C3%B3gicas-mensais-entenda-como-o-numer%C3%B3scopo-mensal-pode-transformar-seu-m%C3%AAs

A fórmula do exemplo é Caminho de Vida + algarismos do mês e do ano consultados, reduzida a um dígito. Para Caminho 7, abril de 2024: `7 + 0 + 4 + 2 + 0 + 2 + 4 = 19 → 10 → 1`. O exemplo não usa o dia do calendário. O artigo não estabelece o Dia Pessoal.

Os dois artigos divergem entre si. Nenhum dos dois é transportado para a candidata de Decoz.

## 5. Comparação

| Tema | Decoz, páginas atuais | Machado, transcrição de 2014 | Artigos de Berzoti no site da ABRAN |
| --- | --- | --- | --- |
| Mês | Ano Pessoal, ou a soma longa, mais o mês civil | Fórmula não encontrada | 27 de julho: Caminho de Vida + mês e ano consultados. 29 de junho: dia e mês de nascimento reduzidos + mês atual + ano reduzido |
| Dia | Mês Pessoal + dia civil, ou a soma longa | Fórmula não encontrada | Não estabelecido |
| Caminho de Vida | O ano de nascimento não entra | Não ligado a estes indicadores nas passagens lidas | Entra só no artigo de 27 de julho |
| Ano Pessoal | O mês depende do Ano Pessoal do ano civil | Sem elo publicado nestas passagens | O artigo de 29 de junho soma ano e mês atuais a um número de nascimento, sem chamar isso de Ano Pessoal da ADR 0026 |
| Outubro, novembro, dezembro | 10 e 11 aparecem inteiros na soma publicada. Uma frase da página mensal reduz 12 a 3 antes da soma. O dígito coincide. A trilha proposta usa 12, como convenção do projeto | Sem regra encontrada | O exemplo de mês usa abril como 0 e 4, e março como 3 |
| Mestres | O 11 do exemplo de 2026 segue para 2. A página diz que o mestre não é reconhecido no ano, no mês e no dia | Sem regra destes indicadores | O artigo de 29 de junho reduz 14 e 16. Não mostra 11, 22 ou 33 como resultado mensal |
| Fronteira | Número do mês civil e do dia civil. Cúspide descrita, sem data | Sem regra | Sem cúspide nem dia pessoal |

Para 22/01/1987 e dezembro de 2026, a candidata Decoz dá Mês Pessoal 9. A aplicação do artigo de 27 de julho, com o Caminho 3 da ADR 0019, dá `3 + 1 + 2 + 2 + 0 + 2 + 6 = 16 → 7`. Os resultados divergem. Essa aplicação só mostra a distância entre as contas. Não é resultado do MVP.

## 6. Fórmula candidata do Mês Pessoal

`MP = reduzir(mês de nascimento + dia de nascimento + ano de referência + mês civil)`

O ano de referência é o da ADR 0026, com quatro algarismos. O mês civil entra inteiro, de 1 a 12. Outubro é 10, novembro é 11 e dezembro é 12 na trilha canônica proposta.

Usar 12 para dezembro é convenção metodológica desta proposta, para a soma longa representar o mês civil. A página mensal de Decoz, no parágrafo da virada, apresenta dezembro como 3. Os dígitos finais conferidos coincidem. As trilhas intermediárias diferem. Não se afirma que todas as páginas consultadas usam a apresentação 12.

Quando o Ano Pessoal já é o dígito da ADR 0026, `reduzir(Ano Pessoal + mês civil)` chega ao mesmo dígito nos casos conferidos. A trilha canônica proposta é a soma longa, pelo mesmo motivo da ADR 0026: a página de leitura a publica e a soma original fica visível. A forma curta permanece apresentação equivalente do dígito, não segunda regra.

O Caminho de Vida não entra. O ano de nascimento não entra.

## 7. Fórmula candidata do Dia Pessoal

`DP = reduzir(mês de nascimento + dia de nascimento + ano de referência + mês civil + dia civil)`

O dia civil entra inteiro: 31 permanece 31 na soma.

Quando o Mês Pessoal já é o dígito da candidata, `reduzir(Mês Pessoal + dia civil)` chega ao mesmo dígito, desde que 11, 22 e 33 da soma curta também sejam reduzidos. Se a soma curta parasse em 22 ou 33, o resultado divergiria da soma longa. A página mensal reduz o 11 e diz que o mestre não é reconhecido nestes ciclos. A candidata reduz.

## 8. Reduções e números mestres

O resultado candidato é um dígito de 1 a 9.

- 11 → 2
- 22 → 4
- 33 → 6

O caso do 11 está publicado: `2027 → 11 → 2`, com a frase de que esse mestre não vale para ano, mês e dia. Os passos 22 → 4 e 33 → 6, nos casos de 22/01/1987, são aplicação dessa frase e da política já aceita do Ano Pessoal. Não são exemplos publicados de um Mês Pessoal 22 ou de um Dia Pessoal 33.

A lista é própria destes indicadores. Não altera Caminho de Vida, Ciclos de Vida, Pináculos nem Desafios.

Compostos que não são mestres, como 10, 12, 13, 14, 16, 17, 18, 19 e 35, seguem até um dígito. Guardar 16 ou 25 como chave de interpretação não é decidido aqui.

## 9. Temporalidade e transições

O número do Mês Pessoal é o do mês civil consultado, dentro do ano de referência. O número do Dia Pessoal é o do dia civil desse mês.

### Sobreposição descrita e cúspide não calculada

Decoz descreve, na página de previsão, uma sobreposição nas extremidades do ciclo mensal. O texto liga essa sobreposição ao dia de nascimento. Isso é informação geral da fonte.

O cálculo individualizado de uma cúspide não tem fórmula nem data operacional nas páginas consultadas. Nenhuma duração é proposta.

Se esta política for aprovada, o MVP:

- não calcula cúspides;
- não seleciona automaticamente um mês vigente por influência;
- não afirma que determinada pessoa está sob a influência de um mês específico por causa de uma cúspide;
- apresenta, no máximo, uma nota explicativa geral, sem previsão individualizada.

A nota geral ainda depende de aprovação humana. Não fixa dia, hora nem fuso.

A queda de dezembro para janeiro, e a queda do último dia de um mês para o dia 1 do seguinte, são consequências da troca do ano ou do mês na soma. Não são uma regra extra de calendário e não são uma cúspide calculada.

### Data civil válida

O dia consultado pertence a uma data civil válida. Vale a política de calendário já aceita na ADR [0018](../decisions/0018-data-de-nascimento.md): gregoriano proléptico, forma interna `YYYY-MM-DD`, ano de `0001` a `9999`, e dia real desse calendário. Data impossível não é corrigida. Data incompleta não produz número.

Esta proposta não cria outra metodologia de calendário. A ausência de regra especial de cúspide para 29 de fevereiro não autoriza uma data inválida. `2026-02-29` não entra, porque 2026 não é bissexto nessa regra. `2024-02-29` é um dia real e pode ser consultado. Nesse dia, o mês entra como 2 e o dia como 29, sem duração de cúspide e sem deslocar a conta para 1.º de março.

Hora e fuso não aparecem nestas páginas de Decoz. Não se importa a hora de Machado.

### Janela do ano de referência

A janela de produto do ano, da ADR 0026, não é regra de Decoz para o mês. A candidata propõe usá-la só porque o mês e o dia pedem um ano de referência já aceito: mês ou dia de um ano anterior ao nascimento não seria oferecido. Mês e dia dentro do ano de nascimento continuariam oferecidos, inclusive antes do aniversário. Isso é compatibilidade de produto, sujeita a aprovação, e fica independente da soma.

## 10. Casos de teste

Nenhum número entrou no motor. O Ano Pessoal de 22/01/1987 é o da ADR 0026: 2026 dá `1 + 22 + 2026 = 2049 → 15 → 6`; 2027 dá `2050 → 7`. O Caminho dessa data continua 3 e não entra na conta.

| Caso | Conta longa | Forma curta | Dígito |
| --- | --- | --- | --- |
| TC-PM-1987-2026-10 | `1 + 22 + 2026 + 10 = 2059 → 16 → 7` | `6 + 10 = 16 → 7` | 7 |
| TC-PM-1987-2026-11 | `2060 → 8` | `6 + 11 = 17 → 8` | 8 |
| TC-PM-1987-2026-12 | `1 + 22 + 2026 + 12 = 2061 → 9` | `6 + 12 = 18 → 9` | 9 |
| TC-PM-1987-2027-01 | `1 + 22 + 2027 + 1 = 2051 → 8` | `7 + 1 = 8` | 8 |

Dezembro é 9 e janeiro seguinte é 8. A sequência não segue para 1 nem para 10.

A trilha canônica de dezembro usa 12. A apresentação da página mensal, que reduz 12 a 3 antes da soma, daria `6 + 3 = 9` e, na soma longa, `1 + 22 + 2026 + 3 = 2052 → 9`. O dígito é o mesmo. O intermediário `18` ou `2061` não aparece nessa apresentação. `2026-02-29` não é caso: não é data válida na ADR 0018.

Dias de dezembro de 2026. O Mês Pessoal candidato é 9. A soma longa parte de 2061.

| Dia | Forma curta | Soma longa | Dígito |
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

31 de dezembro de 2026 é 4. 1.º de janeiro de 2027 é `2052 → 9`, não 5.

Os dias 2, 13 e 24 passam por 11, 22 e 33 na forma curta. A soma longa do dia 13 passa por 13, e a do dia 24 passa por 15. O dígito coincide porque a candidata não para no mestre. Se parasse, a forma curta daria 22 e 33, e a soma longa daria 4 e 6.

10, 12, 13, 16, 17 e 18 são compostos não mestres e seguem reduzindo. No outubro deste nascimento, 16 → 7. No novembro, 17 → 8.

Casos publicados, de outra data, para conferência da fonte:

- 15 de maio, fevereiro de 2026: `2048 → 14 → 5`. Dia 3: `2051 → 8`.
- 5 de maio, novembro de 2026: `11 + 2 = 13 → 4`. Dezembro descrito como 5. Janeiro de 2027 descrito como 4.
- Página diária: outubro `4 + 10 = 14 → 5`. Dia `5 + 12 = 17 → 8`. Dia `4 + 31 = 35 → 8`. O 1.º do mês seguinte, nesse exemplo, é 6.

## 11. Lacunas e riscos

- As páginas 188–191 do livro de 2002 não foram lidas. Uma divergência com o impresso permanece possível.
- A transcrição de Machado não fornece Mês Pessoal nem Dia Pessoal. O impresso pode ter uma passagem não capturada.
- Os artigos de Berzoti não são regra de Machado nem fórmula estável: junho e julho não usam a mesma conta.
- A frase de dezembro usa 3, e os exemplos de outubro e novembro usam 10 e 11. O dígito coincide e a trilha muda. A versão 0.2 propõe 12 como convenção da soma longa, sem atribuir essa apresentação a todas as páginas.
- 22 e 33 como resultados não aparecem publicados. A redução deles é aplicação da frase sobre o mestre.
- A sobreposição mensal está descrita. O cálculo individualizado da cúspide não tem data. Preencher um vigente, ou dizer que alguém está sob um mês por causa da cúspide, preencheria essa lacuna sem fonte.
- O efeito de 16 e de 25 no texto do dia é interpretação. Antecipá-lo aqui invadiria P18.
- A janela a partir do ano de nascimento é decisão de produto da ADR 0026. Estendê-la ao mês e ao dia é proposta de compatibilidade, não frase de Decoz.

## 12. Decisões que exigem aprovação humana

1. Adotar a soma longa como trilha do Mês Pessoal e do Dia Pessoal, com a forma curta apenas equivalente no dígito.
2. Fazer o mês civil entrar inteiro, de 1 a 12. Dezembro entra como 12 na trilha canônica. Essa escolha é convenção do projeto. A apresentação que reduz 12 a 3 antes da soma permanece diferença documental de trilha, com o mesmo dígito.
3. Fazer o dia civil entrar inteiro, e só quando a data consultada for um dia real na política da ADR 0018. Data inválida não produz número. A ausência de cúspide especial para 29 de fevereiro não autoriza `2026-02-29`.
4. Reduzir até um dígito de 1 a 9, inclusive 11, 22 e 33, sem preservá-los.
5. Não usar Caminho de Vida, ano de nascimento, Ciclos de Vida, Pináculos nem Desafios.
6. Associar o número ao mês civil e ao dia civil consultados. Não calcular cúspide. Não selecionar automaticamente um mês vigente por influência. Não afirmar que uma pessoa está sob um mês específico por causa de uma cúspide.
7. Se a nota for aprovada, limitar a cúspide a uma explicação geral, sem previsão individualizada e sem duração inventada.
8. Tratar a descontinuidade de dezembro para janeiro, e a do último dia para o dia 1, como efeito da fórmula.
9. Não criar regra especial de cúspide, hora ou fuso para 29 de fevereiro. Um 29 de fevereiro válido na ADR 0018 entra como mês 2 e dia 29. Um 29 de fevereiro inválido não produz número.
10. Decidir se a janela de produto do ano de referência segue a ADR 0026.
11. Reservar os textos, inclusive o efeito dos compostos 16 e 25, para P18.
12. Não importar Machado, por falta de fórmula nestes indicadores, nem os artigos de Berzoti.

Estado: aprovada em 07/12/2026. A formalização é a ADR [0027](../decisions/0027-mes-pessoal-e-dia-pessoal.md). Os doze pontos foram aceitos. A janela de produto da ADR 0026 aplica-se ao mês e ao dia. Nenhum código ou cálculo foi implementado.

O corpo acima é o histórico da versão 0.2. A decisão aceita é a ADR 0027. Nenhum código ou cálculo foi implementado.
