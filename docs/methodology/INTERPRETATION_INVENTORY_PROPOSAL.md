# Proposta — Inventário das interpretações

Versão: 0.1

Status: **aprovada em 07/12/2026** na estrutura editorial. A formalização é a ADR [0029](../decisions/0029-politica-editorial.md). O texto abaixo permanece o histórico da investigação. A política aprovada precisa o português como referência e divide P18 em catálogo individual e interpretação integrada. Nenhum verbete foi redigido. O motor permanece `pending`. O status geral da metodologia não muda com este arquivo.

Referência metodológica principal: Hans Decoz.

Referência comparativa: Roberto Machado/ABRAN.

Escopo: P18. Editorial. Não antecipa P20.

Consulta das páginas atuais: 07/12/2026.

Os parágrafos longos dos artigos e dos relatórios de Decoz não são reproduzidos aqui. O que se registra é a existência do texto, o tema, a chave numérica e a condição. A redação do produto continua sem aprovação.

## 1. Objetivo e escopo

P18 está nomeado na especificação como interpretação integrada e síntese. É item editorial. As cinco perguntas já escritas são: quem aprova os textos; se cada número tem um texto por tema; se combinações geram texto próprio; se a tradução para português, espanhol e inglês é literal ou adaptada; e o que a interpretação integrada e a síntese de autoconhecimento acrescentam além dos temas separados.

O roteiro pede, na etapa da biblioteca, textos nos três idiomas, endereçados por metodologia, versão, tema, número e idioma. Chave desconhecida não recebe texto inventado. O formato da versão continua em P20. Esta proposta não o define.

O briefing lista, no Mapa, Caminho de Vida, Expressão, Alma, Personalidade, Dia de nascimento, Ciclos de vida, Pináculos, Desafios, interpretação integrada e síntese de autoconhecimento. Em Ciclos, lista Ano pessoal, Mês pessoal, a análise dos três meses do trimestre, pináculo e desafio vigentes, e o relatório trimestral.

### Divergência que não reabre conta

O briefing e a etapa 10 do roteiro ainda nomeiam pináculo e desafio vigentes. As ADRs [0024](../decisions/0024-temporalidade-dos-desafios.md) e [0025](../decisions/0025-temporalidade-dos-pinaculos.md) já decidiram o contrário para o MVP: os quatro números são mostrados, e não há vigente. Esta proposta segue essas ADRs. Não escreve texto de “você está neste pináculo” nem de “você está neste desafio”.

O briefing também diz que as regras matemáticas da lista ainda não foram aprovadas. Várias ADRs já aceitaram a conta de cada indicador, e o status global continua `pending`. Essa frase está desatualizada. Não muda o escopo editorial de P18.

A ADR [0028](../decisions/0028-recorte-do-trimestre.md) proíbe interpretação numerológica do trimestre. Os três meses usam, se o catálogo for aprovado, o texto do Mês Pessoal de cada um.

## 2. Inventário

A chave candidata é o resultado já aceito, não um número que a conta descarta. Estado sem número não recebe significado de dígito.

| Tema | Onde a conta está | Resultados que podem aparecer | Fora da chave |
| --- | --- | --- | --- |
| Caminho de Vida | ADR 0019 | 1–9, 11, 22, 33 | 13, 14, 16, 19 e os demais compostos seguem reduzindo |
| Expressão | ADR 0016 | 1–9, 11, 22, 33 | O mesmo. Soma original fica na trilha |
| Alma | ADR 0016 | 1–9, 11, 22, 33, quando há vogal | `empty` e `incomplete` não têm número. Não são 0 nem 9 |
| Personalidade | ADR 0016 | 1–9, 11, 22, 33, quando há consoante | O mesmo vazio e incompleto |
| Dia de Nascimento | ADR 0020 | 1–9, 11, 22 | 33 não é resultado. O dia de calendário não é segundo indicador |
| Ciclos de Vida | ADR 0021 | 1–9, 11, 22, em cada um dos três ciclos | 33 segue para 6. Não há chave 33 |
| Pináculos | ADR 0022 | 1–9, 11, 22, 33, em cada um dos quatro | Não há pináculo vigente |
| Desafios | ADR 0023 | 0–8, nos quatro. O terceiro é o principal | 11, 22 e 33 não são resultado. Não há desafio vigente |
| Ano Pessoal | ADR 0026 | 1–9 | 11, 22 e 33 seguem. Não há vigente |
| Mês Pessoal | ADR 0027 | 1–9 | O mesmo. O trimestre não tem número |
| Dia Pessoal | ADR 0027 | 1–9 | 16 e 25 seguem reduzindo. O efeito no texto está reservado a esta etapa |
| Interpretação integrada | Briefing e P18 | Sem número | O conteúdo não está definido |
| Síntese de autoconhecimento | Briefing e P18 | Sem número | O conteúdo não está definido |

Não entram neste inventário, porque o produto não os calcula: Pirâmide, Essência, Trânsitos, Maturidade, Atitude, Número de Ponte, Desafio Diário e capítulo de dívida cármica. Decoz publica vários deles. Publicar não os traz para o MVP.

## 3. Fontes e confiabilidade

| Fonte | Classe | O que sustenta |
| --- | --- | --- |
| https://www.worldnumerology.com/numerology-articles/numerology-core-numbers.html | Primária. Lida em 07/12/2026 | Cinco núcleos: Caminho, Dia de Nascimento, Expressão, Alma (Heart's Desire / Soul Urge) e Personalidade. O Caminho é o principal. A Expressão é a pessoa no caminho. A Alma é o motivo. A Personalidade é a imagem externa. O dia é um talento |
| https://www.worldnumerology.com/numerology-expression/ | Primária. Lida em 07/12/2026 | Índice de 1 a 9 e de 11, 22 e 33, com um papel curto por número, diferente do artigo longo do Caminho |
| https://www.worldnumerology.com/numerology-life-path/life-path-number-11/ e as páginas 22 e 33 | Primária. Lidas em 07/12/2026 | Artigos próprios de Caminho 11, 22 e 33. Não foram copiados |
| https://www.worldnumerology.com/numerology-master-numbers/master-number-11/ | Primária. Lida em 07/12/2026 | O 11 de Caminho é a posição de maior peso. O texto acrescenta as qualidades do 2 |
| https://www.worldnumerology.com/numerology-birthday-numbers/ | Primária. Lida em 07/12/2026 | O dia é lido como número duplo e como dígito. 15 e 24 são ambos 6 e são descritos como talentos diferentes |
| https://www.worldnumerology.com/numerology-period-cycles/ | Primária. Lida em 07/12/2026 | Três capítulos de crescimento, do mês, do dia e do ano. Não publica, nessa página, um verbete por número |
| https://www.worldnumerology.com/numerology-pinnacles/ | Primária. Lida em 07/12/2026 | Quatro atmosferas. A transição é sentida cerca de dois anos antes. A página não é um verbete de 1 a 9 |
| https://www.worldnumerology.com/personal-numerology-forecast/ | Primária. Lida em 07/12/2026 | Ano Pessoal de 1 a 9, com previsão própria. Mês e dia seguem o mesmo padrão, em escala menor |
| https://www.worldnumerology.com/free-forecasts/daily-number-forecast/ | Primária. Lida em 07/12/2026 | Um dia 7 num mês 4 não é o mesmo que um dia 7 num mês 8. Um 7 vindo de 16 não é o mesmo que um 7 vindo de 25. Há também um desafio diário |
| https://www.worldnumerology.com/numerology-challenges/ | Primária já usada na ADR 0023 | Significados de 0 a 8. O resumo documental está em [CHALLENGES_PROPOSAL.md](CHALLENGES_PROPOSAL.md). Não é redação de produto |
| Amostras oficiais de previsão e de perfil, copyright Hans Decoz | Primária quanto à estrutura. Texto não reproduzido | O ciclo e o pináculo recebem parágrafo do número dentro da posição. O mês da amostra nomeia o dígito do mês e o dígito do ano |
| https://www.worldnumerology.com/numerology-karmic-debt-numbers/ e a página de pontes | Primária para o que Decoz publica fora do MVP | Dívidas 13, 14, 16 e 19, e pontes entre núcleos. Não são indicadores deste produto |
| Hans Decoz e Tom Monte, livro de 2002 | Não reconsultado | Nenhuma frase nova é tratada como conferida |
| Roberto Machado, *Numerologia Pitagórica*, 6.ª edição, 2014 | Comparativa, só no ponto já registrado dos Desafios. Impresso não cotejado | O zero de Machado não é o zero de Decoz e já ficou fora do MVP. Não há, nesta etapa, catálogo confiável dos outros temas |
| Busca por edição oficial de Decoz em português | Sem resultado de autoria Decoz | Livros de outros autores não entram |

## 4. O que está publicado, o que se infere e o que falta

### Publicado por Decoz

1. O mesmo dígito muda de papel conforme o tema. O índice da Expressão dá ao 1 a liderança. O artigo do Caminho 11 é outro texto, e a previsão do Ano Pessoal 1 é outra ainda.
2. 11, 22 e 33 têm artigo próprio de Caminho. A página do mestre 11 diz que as qualidades do 2 continuam presentes, somadas à intuição. Isso é camada de significado. Não altera a ADR 0019, que apresenta 11 e guarda a raiz 2.
3. A página do aniversário examina o dia do calendário e o dígito. Declara que 15 e 24 não revelam o mesmo 6.
4. A página do dia pessoal declara duas combinações: o dia dentro do mês, e o composto 16 ou 25 por trás do mesmo dígito. O desafio diário é um terceiro número, ausente do produto.
5. Ciclos de Vida são descritos como crescimento interno. Pináculos, como circunstâncias externas. Amostras de relatório têm parágrafo do número dentro da posição. A página pública do ciclo não entrega o verbete completo de cada número.
6. Desafios de 0 a 8 estão resumidos na proposta já aceita na conta. O zero de Decoz não é o zero da transcrição de Machado.
7. Dívida cármica e número de ponte estão publicados. As ADRs 0016, 0019 e as seguintes não os adotam como capítulo.

### Inferido

1. O produto comercial de Decoz varia o texto do dia pelo mês e pelo composto. Não foi feito o inventário dos 81 pares de mês e dia, nem o de cada composto.
2. As amostras mostram que pelo menos alguns números de ciclo e de pináculo têm parágrafo próprio naquela posição. Não foi conferido se os doze resultados possíveis existem em cada uma das três posições de ciclo e das quatro de pináculo.

### Convenção necessária para o produto

O catálogo precisa de uma chave estável e de um aprovador. Decoz não define a síntese de autoconhecimento deste briefing, nem quem assina o texto em português. Tradução literal ou adaptada também não está na fonte.

### Não encontrado ou não verificável

1. Texto oficial de Decoz em português ou em espanhol, nesta busca.
2. Catálogo de Machado/ABRAN para Caminho, nome, dia, ciclos, pináculos, ano, mês e dia, cotejado com o impresso.
3. Definição, na fonte, das seções “interpretação integrada” e “síntese de autoconhecimento” com o sentido do briefing.
4. Significado numerológico para Alma ou Personalidade vazia ou incompleta.
5. Texto de trimestre. A ADR 0028 o exclui.
6. O livro de 2002, nesta etapa.

## 5. Mestres, compostos e raiz

A chave candidata é o resultado da ADR daquele tema.

- Onde 11, 22 ou 33 permanecem, a chave é o mestre, não a raiz. A raiz fica na trilha e não substitui o número mostrado.
- A página do mestre 11 acrescenta o 2 dentro do mesmo artigo. Isso não cria uma segunda chave `2` para um Caminho 11.
- No Dia de Nascimento, 33 não é chave. Nos Ciclos de Vida, 33 também não é chave: o resultado é 6. Nos Pináculos e no nome, 33 é chave possível.
- No Ano Pessoal, no Mês Pessoal e no Dia Pessoal, 11, 22 e 33 não são chave.
- 13, 14, 16 e 19 no Caminho e no nome permanecem etapa de trilha. Não são chave de catálogo, pela ADR 0016.
- 16 e 25 no Dia Pessoal também não são resultado. A página de Decoz distingue o efeito. Guardar essa distinção como texto, ou limitá-la ao dígito, é decisão humana. A conta não muda.
- O dia de calendário 1–31 tem artigo em Decoz. A ADR 0020 proíbe interpretação independente desse dia. A proposta não cria trinta e uma chaves.

Uma frase da página de mestres diz que o 11.º e o 22.º dias são reduzidos em quase todos os cálculos. A ADR 0020 preserva 11 e 22 como Dia de Nascimento. A frase não reabre a ADR. O texto, se houver, segue o resultado aceito.

## 6. Comparação Decoz × Machado/ABRAN

| Tema | Decoz, páginas atuais | Machado, material confiável nesta etapa |
| --- | --- | --- |
| Núcleo do mapa | Cinco números, com texto por posição | Não cotejado |
| Mestre | Artigo próprio, e o 11 inclui o 2 | Não cotejado |
| Dia de calendário | Artigo do dia e do dígito | Não cotejado |
| Desafio 0 | Obstáculo menos concentrado, com traços do 9 | A transcrição já registrada pede a prática das nove ausências. Ficou fora do MVP |
| Ano, mês e dia | Dígito de 1 a 9, com textos de previsão e combinações no produto diário | Não cotejado |
| Dívida cármica e pontes | Publicados | Não usados para preencher a lacuna |
| Trimestre | Sem número | Sem número encontrado |

Nenhuma interpretação de Machado é transportada para a recomendação, fora a exclusão do zero já registrada.

## 7. Recomendação para o MVP

O texto desta seção é o histórico escrito antes da aprovação. A formalização está na ADR [0029](../decisions/0029-politica-editorial.md).

1. O catálogo, quando for escrito, usa tema e resultado aceito. Não usa um texto único de “número 7” para Caminho, Expressão, Desafio e Ano Pessoal.
2. A primeira leva não inclui combinações: nem ponte, nem dia dentro do mês, nem 16/25 como segunda chave. O dígito do Dia Pessoal é a chave. A distinção publicada fica registrada para uma decisão posterior.
3. A chave do mestre é o mestre. A raiz pode ser mencionada dentro desse texto, sem trocar o número exibido.
4. Dívida cármica, ponte, atitude, maturidade, essência, trânsito, desafio diário e pirâmide ficam de fora.
5. O Dia de Nascimento usa 1–9, 11 e 22. Não usa o artigo do dia 1–31 como segundo resultado.
6. Desafios usam 0–8. O resumo já existente é referência de fonte, não o texto do produto. O zero de Machado não entra.
7. Não há texto de vigente, nem de trimestre.
8. `empty`, `incomplete` e `rejected` não recebem significado de número. Um aviso de produto, se for aprovado, diz apenas que não há letras ou que a entrada não fechou. Não chama isso de 0 nem de 9.
9. Interpretação integrada e síntese continuam sem texto até o usuário dizer o que acrescentam. Não são preenchidas com o número de ponte.
10. Não há tradução oficial conferida. O inglês das páginas não é colado como texto do produto. Quem redige, e se a versão é literal ou adaptada, espera aprovação.
11. Nenhum verbete entra no catálogo sem aprovação explícita do usuário. O formato da versão espera P20.

## 8. Exemplos de chave

Nenhum texto interpretativo é proposto abaixo. A coluna da chave é o endereçamento candidato. “Não é chave” registra o que a fonte ou uma leitura apressada poderia colocar no lugar do resultado aceito.

| Caso | Resultado aceito | Chave candidata | Não é chave |
| --- | --- | --- | --- |
| Caminho 11 | 11, raiz 2 na trilha | `caminho` + 11 | `caminho` + 2 |
| Dia 29 | 11 | `dia-de-nascimento` + 11 | o dia 29 como segundo texto |
| `1987-01-22`, Desafio 3 | 0 | `desafio` + 0 | vazio, ou o zero de Machado |
| Expressão de referência 8 e Caminho 3 | 8 e 3 | dois temas | um texto só de “número 3” ou de “número 8” |
| Ano Pessoal 3 | 3 | `ano-pessoal` + 3 | o artigo do Caminho 3 |
| Dia Pessoal que passa por 16 ou por 25 e chega a 7 | 7 | `dia-pessoal` + 7 | 16 ou 25 como resultado |
| Ciclo cujo componente soma 33 | 6 | `ciclo-de-vida` + 6 | 33 |
| Pináculo 33 | 33 | `pinaculo` + 33 | 6 |
| Trimestre civil | três Meses Pessoais | três chaves de `mes-pessoal` | uma chave de trimestre |
| Alma sem vogal | `empty` | sem número | 0 ou 9 |
| Data corrente dentro de um pináculo | quatro números e os marcos | quatro chaves de `pinaculo` | “pináculo vigente” |

## 9. Decisões que exigem aprovação humana

1. Confirmar o inventário da seção 2 e a exclusão dos indicadores que Decoz publica e o produto não calcula.
2. Confirmar que a chave é tema mais resultado aceito, com um texto por tema.
3. Confirmar que a primeira leva não tem combinações, pontes nem chave 16/25.
4. Confirmar que o mestre é a chave e que a raiz não é uma segunda entrada.
5. Confirmar que o dia de calendário não recebe texto próprio.
6. Dizer quem aprova cada verbete antes de ele existir.
7. Dizer se a redação em português, espanhol e inglês será literal ou adaptada, e a partir de qual original aprovado.
8. Dizer o que a interpretação integrada e a síntese acrescentam, ou confirmar que ficam vazias nesta leva.
9. Confirmar que não haverá texto de vigente nem de trimestre.

Estado: aprovada em 07/12/2026 na estrutura editorial. A formalização é a ADR [0029](../decisions/0029-politica-editorial.md). No fechamento desta proposta, o catálogo estava vazio e nenhum verbete tinha sido redigido. Depois, o lote-piloto de P18-A ficou em [PILOT_ENTRIES_PROPOSAL.md](PILOT_ENTRIES_PROPOSAL.md). Na versão 0.5, os cinco textos do lote-piloto estão aprovados e não publicados. O Caminho de Vida 11 foi aprovado em 08/12/2026. P18-B continua sem especificação.

## 10. Fora desta proposta

- P20, o esquema de versão.
- Implementação em `numerology/interpretation`.
- Redação dos verbetes.
- Mudança de `METHODOLOGY_STATUS`.
- Qualquer alteração de fórmula.
- Pirâmide, essência, trânsitos e os demais indicadores nomeados na seção 2 como fora do inventário.
