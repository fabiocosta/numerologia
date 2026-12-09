# Proposta — Recorte do trimestre

Versão: 0.1

Status: **aprovada em 07/12/2026**. O usuário aprovou quatro decisões, formalizadas na ADR [0028](../decisions/0028-recorte-do-trimestre.md): trimestre civil; a pessoa escolhe o trimestre; os limites são os das ADRs 0026 e 0027; 29 de fevereiro não altera o trimestre. O texto abaixo permanece o histórico da investigação. A frase da seção 8 que associa uma data de consulta ao trimestre que a contém não foi adotada: a data atual não seleciona o período. Nenhum código ou cálculo foi implementado. O motor permanece `pending`. O status geral da metodologia não muda com este arquivo.

Referência metodológica principal: Hans Decoz.

Referência comparativa: Roberto Machado/ABRAN.

Escopo: MVP do Mapa Numerológico Integral. P16. Não antecipa P18 nem P20.

Consulta das páginas atuais: 07/12/2026.

## 1. Objetivo e escopo

P16 está nomeado na especificação, no roteiro e no briefing: decidir quais três meses entram no relatório de Ciclos. Os candidatos já escritos, ainda sem escolha, são o trimestre civil, três meses a partir do aniversário e três meses a partir da compra ou da renovação.

A investigação procurou uma unidade numerológica de trimestre em Hans Decoz e, em seguida, em Machado/ABRAN. Não encontrou um indicador próprio, uma soma dos três meses nem uma fórmula que escolha o recorte. O que as fontes definem, e o que o projeto já aceitou, é o Mês Pessoal de um mês civil, na ADR [0027](../decisions/0027-mes-pessoal-e-dia-pessoal.md), dentro do ano civil da ADR [0026](../decisions/0026-ano-pessoal.md).

Esta proposta trata o trimestre como janela de três aplicações dessa conta. A janela muda quais meses são analisados. Não cria outro número.

## 2. Hierarquia das fontes

| Fonte | Classe | Uso nesta proposta |
| --- | --- | --- |
| https://www.worldnumerology.com/personal-numerology-forecast/ | Primária. Lida em 07/12/2026 | O Ano Pessoal corre com o ano civil, de janeiro a dezembro. O Mês Pessoal soma o mês civil ao Ano Pessoal. A contagem dos meses não começa depois do mês de nascimento. A cúspide descrita varia e não traz data |
| https://www.worldnumerology.com/do-your-own-reading/ | Primária. Lida em 07/12/2026 na investigação de P15 e revista nesta etapa quanto ao ciclo | Publica Ano Pessoal, Mês Pessoal e Dia Pessoal. Não publica trimestre |
| https://www.worldnumerology.com/free-forecasts/monthly-numerology-forecast.html | Primária. Lida em 07/12/2026 | A sequência mensal sobe de um em um dentro do ano civil e quebra de dezembro para janeiro. A página diz que não usa previsão semanal |
| https://www.worldnumerology.com/pdf/A-YEARLY-NUMEROLOGY-FORECAST.pdf | Primária. Amostra oficial, copyright Hans Decoz 1987–2015. Lida em 07/12/2026 | Lista os doze Meses Pessoais de 2017, de janeiro a dezembro. A frase dos “próximos três meses” refere-se a previsões diárias incluídas no produto |
| https://www.worldnumerology.com/numerology-software/decoz-software-6-dialog-boxes.html | Primária. Manual do software. Lida em 07/12/2026 | O intervalo de Meses Pessoais é configurável. O padrão é o mês corrente mais 25 meses. A roda do ano tem doze meses e começa em janeiro |
| https://www.worldnumerology.com/personal-numerology-forecast/personal-years-and-essence-cycles.html | Primária. Lida em 07/12/2026 | Essência e Trânsitos correm de aniversário a aniversário. Ano, Mês e Dia Pessoais acompanham o ano civil, com a ressalva de que o encaixe exato depende da data de nascimento |
| https://www.worldnumerology.com/numerology-app/ | Primária como página de produto. Lida em 07/12/2026 | A assinatura estende a previsão diária a três meses à frente. Não define um trimestre de Meses Pessoais |
| Hans Decoz e Tom Monte, *Numerology: Key to Your Inner Self*, Perigee, 2002, pp. 180–181 | Não reconsultada nesta etapa | A ADR [0022](../decisions/0022-pinaculos.md) já registrou cúspide de três meses nas extremidades do Ano Pessoal. Essas páginas não foram reabertas. Nenhuma frase nova é tratada como conferida aqui |
| Roberto Machado, *Numerologia Pitagórica*, 6.ª edição, 2014 | Comparativa. Transcrição já usada no projeto. Impresso não cotejado | O Ano Pessoal comparado em P14 vai de aniversário a aniversário. A lista de siglas não traz Mês Pessoal, Dia Pessoal nem trimestre |
| Busca no site da ABRAN por trimestre, trimestral e “três meses”, em 07/12/2026 | Sem resultado utilizável | Nenhuma página da associação foi encontrada sobre um recorte trimestral. Nada é inventado para preencher a lacuna |

Transcrições de terceiros, páginas sem autoria e homônimos de Roberto Machado fora da numerologia não entram como fonte.

## 3. O que cada fonte declara, o que se infere e o que falta

### Declarado por Decoz

1. O Ano Pessoal acompanha o ano civil, de janeiro a dezembro. A página de previsão o diz, e o relatório de John Peter Neyman, nascimento em 22 de outubro de 1975, lista janeiro a dezembro de 2017.
2. O Mês Pessoal é o mês civil somado ao Ano Pessoal. A mesma página diz que nenhum numerólogo começaria a contagem dos Meses Pessoais depois do mês de nascimento, e usa isso como indício de que o ano vai de janeiro a dezembro.
3. Dentro do ano civil, o mês seguinte soma um a mais. De dezembro para janeiro a sequência quebra, porque o ano civil e o mês civil mudam juntos. O exemplo publicado, para nascimento em 5 de maio, é dezembro de 2026 como Mês Pessoal 5 e janeiro de 2027 como Mês Pessoal 4.
4. Há sobreposição nas extremidades do Ano Pessoal e do Mês Pessoal. No Ano Pessoal, o exemplo de quem nasce em fevereiro fala em “talvez um ou dois meses” no início, cinco ou seis meses de maturidade e cinco ou seis meses de declínio. No Mês Pessoal, a cúspide depende do dia de nascimento, “em escala menor”, sem data. A amostra de 2015 fala em cerca de cinco dias no fim e no início de cada mês. Nenhuma dessas frases fixa três meses de relatório.
5. A página mensal declara que não usa previsão semanal. Os ciclos nomeados no cálculo são ano, mês e dia.
6. A amostra inclui “previsões diárias dos próximos três meses”, atualizadas a cada mês, de modo que sempre haja ao menos três meses de dias pela frente. O sumário do mesmo PDF continua listando os doze Meses Pessoais do ano civil.
7. O manual do software pede o primeiro e o último mês das contas de Mês Pessoal. O padrão descrito é o mês corrente mais 25 meses. A roda anual tem doze seções, com janeiro na posição inicial.
8. Essência e Trânsitos são outro ciclo, do nome, de aniversário a aniversário. A página os separa do Ano, do Mês e do Dia Pessoais.

### Inferido dos exemplos

1. Os doze meses publicados para 2017, nascimento em 22/10/1975, coincidem com a soma longa já aceita: Ano Pessoal `10 + 22 + 2017 = 2049 → 15 → 6`, e cada mês soma o mês civil. Janeiro é 7 e dezembro é 9. A amostra não agrupa esses doze valores em quatro blocos.
2. Fatiar esse ano em janeiro–março, abril–junho, julho–setembro e outubro–dezembro produz quatro trios internos ao ano civil. Essa fatia é uma leitura possível da lista. A amostra não a nomeia.
3. A frase dos próximos três meses, no PDF e na página do aplicativo, descreve um horizonte móvel de Dias Pessoais a partir da atualização do relatório. Não descreve três Meses Pessoais presos ao calendário civil nem à data de compra deste produto.

### Convenção necessária para o produto

O relatório de Ciclos pede três meses. As fontes consultadas não escolhem quais. Enquanto a escolha não for aprovada, não há trimestre operacional.

A convenção candidata, na seção 8, é o trimestre civil do ano consultado. Ela não está nas fontes como unidade numerológica. Está proposta porque reparte o ano civil que Decoz usa, sem reiniciar a contagem no aniversário e sem depender da data de compra.

### Não encontrado ou não verificável

1. Um Número de Trimestre, uma soma dos três meses ou uma redução própria do recorte.
2. A expressão “personal quarter”, ou equivalente, como ciclo de cálculo nas páginas lidas.
3. Uma regra que fixe janeiro–março, abril–junho, julho–setembro e outubro–dezembro.
4. Uma regra que fixe três meses a partir do aniversário, seja pelo mês de nascimento, seja pela data do aniversário.
5. Uma regra que fixe três meses a partir da compra, da renovação ou da consulta.
6. Duração, data ou fórmula que converta a cúspide em calendário. Isso já ficou fora do cálculo nas ADRs 0026 e 0027. Esta proposta não reabre essa duração.
7. O gráfico de cúspides da página de previsão não foi transcrito como tabela. A evidência usada é a frase sobre o nascimento em fevereiro.
8. As páginas 180–181 do livro de 2002 não foram reabertas. A cúspide de três meses registrada na ADR 0022 permanece o que essa ADR e a ADR 0026 já disseram: contexto do Ano Pessoal, sem calendário operacional. Não é lida aqui como definição do relatório trimestral.
9. Fórmula de trimestre em Machado ou no site da ABRAN. O impresso de 2014 não foi cotejado.

## 4. Fórmulas

Não há fórmula nova.

O Mês Pessoal de cada mês da janela, se a janela for aprovada, continua o da ADR 0027:

`MP = reduzir(mês de nascimento + dia de nascimento + ano de referência + mês civil)`

O mês civil entra inteiro, de 1 a 12. Dezembro entra como 12. A redução vai a um dígito de 1 a 9. 11, 22 e 33 seguem para 2, 4 e 6. O Caminho de Vida não entra. O ano de nascimento não entra.

O ano de referência é o ano civil daquele mês. Um trio que atravesse janeiro usa o Ano Pessoal de dezembro num mês e o Ano Pessoal de janeiro no outro. Essa quebra está publicada. Não é uma regra extra do trimestre.

A forma curta `reduzir(Ano Pessoal + mês civil)` coincide no dígito e não é a trilha. A trilha continua a soma longa.

### O que não se propõe

Somar os três dígitos e reduzir de novo produziria um quarto número. Para 15 de maio de 2026, o segundo trimestre civil seria 7, 8 e 9. A soma `7 + 8 + 9 = 24 → 6` não aparece nas fontes. Não é resultado candidato.

Preservar 11, 22 ou 33 no trimestre também não tem fonte. No mesmo ano, agosto passa por 11 na forma curta, `3 + 8 = 11 → 2`, e por 11 na soma longa, `2054 → 11 → 2`. O Mês Pessoal aceito é 2. O recorte não guarda o 11.

## 5. Comparação Decoz × Machado/ABRAN

| Tema | Decoz, páginas e amostra atuais | Machado, transcrição de 2014 | Site da ABRAN, busca de 07/12/2026 |
| --- | --- | --- | --- |
| Unidade dos meses | Doze meses do ano civil, de janeiro a dezembro | Mês Pessoal não encontrado | Trimestre não encontrado |
| Início da contagem | Janeiro. A página rejeita começar a contagem depois do mês de nascimento | O Ano Pessoal comparado em P14 vai de aniversário a aniversário. Isso não foi estendido a um trimestre | Sem regra |
| Horizonte de três meses | Previsão diária incluída no relatório, atualizada todo mês. O aplicativo repete três meses de dias à frente | Sem regra | Sem regra |
| Intervalo no software | Primeiro e último mês escolhidos por quem opera o programa. Padrão descrito: mês corrente mais 25 meses | Sem regra | Sem regra |
| Cúspide | Sobreposição descrita, sem data operacional. O livro de 2002, não reconsultado aqui, tem o registro anterior de três meses nas extremidades do Ano Pessoal | Hora de nascimento no Ano Pessoal, já deixada fora da ADR 0026 | Sem regra |
| Número do trimestre | Não encontrado | Não encontrado | Não encontrado |

O período de aniversário a aniversário de Machado não é transportado para a janela. Os artigos de Berzoti já afastados na ADR 0027 também não definem trimestre e não entram.

## 6. Divergências e lacunas

1. A página atual descreve a cúspide do Ano Pessoal com durações variáveis, “talvez” um ou dois meses no exemplo de fevereiro. O registro do livro de 2002, não reaberto nesta etapa, fala em três meses nas extremidades. A ADR 0026 já deixou essa divergência sem duração operacional. Usar “três meses” da cúspide como tamanho do relatório confundiria duas questões. Esta proposta não as une.
2. A amostra de 2015 fala em cerca de cinco dias de transição do Mês Pessoal. A página atual não dá esse número: liga a cúspide mensal ao dia de nascimento e não publica a data. A ADR 0027 já recusou a cúspide individual. O recorte não a calcula.
3. “Próximos três meses” na amostra e “três meses à frente” no aplicativo são horizonte de Dias Pessoais. O padrão do software para Meses Pessoais é de 25 meses, não de três. São embalagens de produto da própria Decoz, diferentes entre si, e diferentes de um trimestre numerológico.
4. A frase sobre nove meses, na página de previsão, vem no mesmo período em que os Meses Pessoais seguem o padrão de 1 a 9. É a espiral já aceita. Não é um bloco de nove meses nem um trimestre.
5. Essência e Trânsitos começam no aniversário. São outro indicador, fora de P16. Não autorizam, por analogia, três meses a partir do aniversário.
6. Os três candidatos do produto selecionam conjuntos diferentes. A seção 7 mostra casos em que a diferença é numérica. Nenhum candidato está nomeado por Decoz. A recomendação da seção 8 é convenção de produto apoiada no ano civil que a fonte usa. Continua sujeita a aprovação humana.
7. Dentro do candidato “a partir do aniversário” há duas leituras que as fontes não separam: três meses civis a contar do mês de nascimento, ou o intervalo que começa no dia do aniversário. A segunda leitura pode tocar quatro meses civis. O mesmo ocorre em “a partir da compra”: o mês da compra e os dois seguintes, ou noventa dias a partir do dia da compra. Esta proposta não escolhe a leitura interna desses candidatos.
8. Para nascimento em 29 de fevereiro, o trimestre civil de um ano comum ainda tem fevereiro como mês 2. Uma janela que comece no dia do aniversário não tem esse dia em ano comum. A ADR 0021 usa 1.º de março nos Ciclos de Vida. As ADRs 0026 e 0027 não importam essa fronteira. Uma janela de aniversário reabriria a pergunta. O trimestre civil não precisa dela.

## 7. Exemplos conferidos

As contas usam a soma longa da ADR 0027. Nenhum valor entrou no motor. Os dígitos de `1987-01-22` em outubro, novembro e dezembro de 2026, e em janeiro de 2027, já estão aceitos em [TEST_CASES.md](TEST_CASES.md). O Ano Pessoal de 15 de maio de 2026 é o 3 publicado. O Ano Pessoal de 2017 e os doze meses do relatório Neyman estão na amostra. Os demais trios são aplicação da mesma conta a uma janela ainda não aprovada.

### Amostra publicada, 22/10/1975, ano civil 2017

`10 + 22 + 2017 = 2049 → 15 → 6`. A amostra publica o Ano Pessoal 6 e, na ordem, os meses 7, 8, 9, 1, 2, 3, 4, 5, 6, 7, 8, 9.

| Recorte | Meses | Dígitos | O que a fonte faz com esse trio |
| --- | --- | --- | --- |
| Civil, janeiro–março | 1, 2, 3 | 7, 8, 9 | Não o nomeia. Os três valores estão na lista anual |
| Civil, abril–junho | 4, 5, 6 | 1, 2, 3 | Idem |
| Civil, julho–setembro | 7, 8, 9 | 4, 5, 6 | Idem |
| Civil, outubro–dezembro | 10, 11, 12 | 7, 8, 9 | Idem |
| Três meses civis desde o mês de nascimento | outubro, novembro, dezembro | 7, 8, 9 | Coincide com o quarto civil só porque outubro abre esse bloco |
| Do dia 22/10/2017 ao dia 21/01/2018 | outubro, novembro, dezembro e janeiro de 2018 | 7, 8, 9 e 8 | Janeiro de 2018 não está na lista de 2017. `10 + 22 + 2018 + 1 = 2051 → 8`. O Ano Pessoal 7 de 2018 está publicado; o mês de janeiro de 2018 é aplicação |

### 15/05, ano 2026

Ano Pessoal publicado e aceito: `5 + 15 + 2026 = 2046 → 12 → 3`.

| Recorte | Soma longa | Dígitos |
| --- | --- | --- |
| Civil, janeiro–março | 2047 → 4; 2048 → 5; 2049 → 6 | 4, 5, 6 |
| Civil, abril–junho | 2050 → 7; 2051 → 8; 2052 → 9 | 7, 8, 9 |
| Civil, julho–setembro | 2053 → 1; 2054 → 11 → 2; 2055 → 3 | 1, 2, 3 |
| Civil, outubro–dezembro | 2056 → 4; 2057 → 5; 2058 → 6 | 4, 5, 6 |
| Três meses civis desde maio | 2051 → 8; 2052 → 9; 2053 → 1 | 8, 9, 1 |
| Mês da compra em março e os dois seguintes | 2049 → 6; 2050 → 7; 2051 → 8 | 6, 7, 8 |

O trio desde maio, 8, 9, 1, não é nenhum dos quatro trimestres civis. O trio de uma compra em março, 6, 7, 8, também não. Agosto reduz 11 a 2. Esse 2 é o Mês Pessoal. O 11 não vira resultado do trimestre.

Do dia 15/05 ao dia 14/08 a janela toca maio, junho, julho e agosto: 8, 9, 1 e 2. São quatro meses civis. A leitura por data do aniversário não cabe em “três meses” sem uma regra de corte que a fonte não dá.

### `1987-01-22`, ano 2026

Ano Pessoal aceito: `2049 → 15 → 6`. Janeiro de 2027: `2050 → 7` no ano, e Mês Pessoal `2051 → 8`.

| Recorte | Dígitos | Nota |
| --- | --- | --- |
| Civil, janeiro–março de 2026 | 7, 8, 9 | `2050 → 7`, `2051 → 8`, `2052 → 9` |
| Civil, outubro–dezembro de 2026 | 7, 8, 9 | Já aceitos, com dezembro como 12 e soma `2061 → 9` |
| Três meses civis desde janeiro | 7, 8, 9 | Coincide com o primeiro civil porque o nascimento é em janeiro. Esta data não separa os dois candidatos |
| Novembro de 2026, dezembro de 2026 e janeiro de 2027 | 8, 9, 8 | Novembro e dezembro estão aceitos. Janeiro de 2027 está aceito como 8. A sequência não segue de 9 para 1 |

Um trimestre civil não atravessa essa quebra. Uma compra em novembro atravessa.

### 29 de fevereiro e ano de referência 2026

O Ano Pessoal aceito para mês 2 e dia 29 é `2057 → 14 → 5`. O primeiro trimestre civil, se fosse aprovado, teria janeiro `2058 → 6`, fevereiro `2059 → 7` e março `2060 → 8`. Fevereiro entra como mês 2. 2026 não é bissexto: a data 29/02/2026 não existe e não é necessária para nomear o trimestre civil. Uma janela aberta no dia do aniversário não tem dia em 2026. Esta proposta não desloca essa janela para 1.º de março.

### Ano anterior ao nascimento

A restrição de produto das ADRs 0026 e 0027 continua: ano anterior ao nascimento não é oferecido. Um trimestre do ano de nascimento, mesmo antes do aniversário, seguiria essa mesma janela de produto, porque um mês anterior ao aniversário dentro do ano de nascimento já é oferecido. Isso é herança proposta da restrição existente. Não é regra de Decoz e precisa de confirmação humana.

## 8. Recomendação

O texto desta seção é o histórico escrito antes da aprovação. A formalização está na ADR [0028](../decisions/0028-recorte-do-trimestre.md).

1. P16 não cria indicador, soma nem política de mestres. Cada mês da janela é o Mês Pessoal da ADR 0027, com a trilha longa, dezembro como 12 e dígito de 1 a 9.
2. A janela candidata é o trimestre civil do ano consultado: janeiro–março, abril–junho, julho–setembro ou outubro–dezembro. O parâmetro é o ano civil e o índice do trimestre, no mesmo sentido em que o Ano Pessoal recebe um ano explícito.
3. Os três meses são meses civis inteiros. Não há dia de início dentro do mês, cúspide, hora nem fuso.
4. O relatório mostra o ano e o trimestre consultados. Não escolhe um trimestre vigente por influência. A sobreposição descrita por Decoz continua contexto, como nas ADRs 0026 e 0027.
5. Associar uma data de consulta ao trimestre civil que a contém, pelo calendário gregoriano da ADR [0018](../decisions/0018-data-de-nascimento.md), é apresentação do período consultado. Não é cúspide numerológica.
6. Os outros dois candidatos ficam documentados e não são a recomendação. Três meses desde o aniversário contradizem a contagem que Decoz prende a janeiro, deixam o limite do intervalo por decidir e, em novembro ou dezembro, atravessam a quebra de ano. Três meses desde a compra não têm fórmula na fonte; a frase de três meses da amostra é de Dias Pessoais; o padrão do software não é três meses.
7. Machado/ABRAN não entra na janela.

Esta recomendação é convenção de produto. Decoz não nomeia o trimestre. A aprovação posterior está na ADR [0028](../decisions/0028-recorte-do-trimestre.md). A data atual não seleciona o trimestre.

## 9. Decisões que exigem aprovação humana

1. Confirmar que P16 é só a janela, sem número de trimestre e sem soma dos três dígitos.
2. Aprovar, alterar ou recusar o trimestre civil como essa janela.
3. Se o trimestre civil for recusado, escolher explicitamente a outra janela e o corte interno que as fontes não dão: mês civil ou dia de aniversário; mês da compra ou contagem de dias.
4. Confirmar que a consulta segue a janela de produto das ADRs 0026 e 0027, inclusive um trimestre do ano de nascimento anterior ao aniversário, e que ano anterior ao nascimento não é oferecido.
5. Confirmar que não há trimestre vigente por influência e que a cúspide não é calculada.
6. Confirmar que 29 de fevereiro não desloca o trimestre civil e que a fronteira de 1.º de março dos Ciclos de Vida não entra.

Estado: aprovada em 07/12/2026. A formalização é a ADR [0028](../decisions/0028-recorte-do-trimestre.md). As decisões aceitas são o trimestre civil, a escolha pela pessoa, os limites das ADRs 0026 e 0027, e a permanência de fevereiro no primeiro trimestre. Três meses desde o aniversário e três meses desde a compra ou a renovação não foram adotados. A data atual não seleciona o período. Nenhum código ou cálculo foi implementado.

## 10. Fora do MVP e fora desta proposta

- Textos de interpretação, em P18.
- Esquema de versão, em P20.
- Duração da cúspide do Ano Pessoal e do Mês Pessoal.
- Se o período cobrado na assinatura é o mesmo trimestre analisado.
- Se “revisão de ciclo” e “revisão trimestral” são o mesmo registro. A ADR [0005](../decisions/0005-privacidade-do-caderno.md) já deixa essa diferença para uma decisão própria.
- Essência, Trânsitos e qualquer ciclo de aniversário a aniversário.
- Previsão semanal.
- Implementação no motor e mudança de `METHODOLOGY_STATUS`.
