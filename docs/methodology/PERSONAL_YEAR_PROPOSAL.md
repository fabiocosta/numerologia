# Proposta — Ano Pessoal

Versão: 0.1

Status: **aprovada em 07/12/2026**. O usuário aprovou a versão 0.1 explicitamente. A formalização é a ADR [0026](../decisions/0026-ano-pessoal.md). O texto abaixo permanece o histórico dessa aprovação. Não altera as ADRs anteriores. Nenhum código ou cálculo foi implementado. O motor permanece `pending`. O status geral da metodologia não muda com este arquivo.

Referência metodológica principal: Hans Decoz.

Referência comparativa: Roberto Machado/ABRAN.

Escopo: MVP do Mapa Numerológico Integral.

Consulta das páginas atuais de Decoz: 07/12/2026.

## 1. Objetivo

Definir a metodologia de cálculo e a política de apresentação do Ano Pessoal no MVP.

A proposta considera as páginas atuais de Hans Decoz consultadas em 07/12/2026, os registros metodológicos anteriores do projeto e a comparação secundária com Roberto Machado/ABRAN.

A proposta não altera outros indicadores nem antecipa decisões reservadas às etapas P15 e P18.

## 2. Hierarquia metodológica

- Hans Decoz permanece como referência principal.
- Roberto Machado/ABRAN permanece como referência comparativa.
- As fórmulas e regras das duas escolas não serão misturadas.
- Divergências serão documentadas, sem criar uma metodologia híbrida.

## 3. Fórmula matemática proposta

O Ano Pessoal será calculado pela soma integral de:

- Mês de nascimento.
- Dia de nascimento.
- Ano civil de referência.

Fórmula:

`AP = reduzir(mês + dia + ano de referência)`

A redução será feita até um único dígito, de 1 a 9.

Exemplo publicado por Decoz:

Nascimento: 15/05. Ano de referência: 2026.

`5 + 15 + 2026 = 2046`

`2 + 0 + 4 + 6 = 12`

`1 + 2 = 3`

Resultado: Ano Pessoal 3.

### 3.1. Escolha da trilha canônica

Decoz apresenta três formas de chegar ao resultado:

1. Soma integral do mês, dia e ano.
2. Número de Sol reduzido, somado ao ano.
3. Redução dos componentes antes da soma.

Nos exemplos consultados, os resultados finais coincidem, embora os intermediários sejam diferentes.

Esta proposta escolhe a soma integral como trilha canônica do MVP porque:

- Está explicitamente publicada na página de leitura de Decoz.
- Permite preservar a soma original.
- Evita reduções intermediárias desnecessárias.
- Produz uma sequência de cálculo simples e auditável.

A escolha da trilha canônica é uma decisão de implementação do produto baseada na fórmula publicada. Não significa que as outras apresentações estejam incorretas.

## 4. Política de redução e números mestres

O Ano Pessoal será sempre um número de 1 a 9.

Não serão preservados 11, 22 ou 33 neste indicador.

Exemplos:

- `11 → 2`
- `22 → 4`
- `33 → 6`

A regra está alinhada às páginas atuais de Decoz, que explicitamente reduzem números mestres no cálculo do Número de Sol e nos procedimentos do software.

A política de redução do Ano Pessoal será independente das políticas aprovadas para Expressão, Alma, Personalidade, Caminho de Vida, Pináculos e Desafios.

## 5. Ano de referência

O cálculo deverá receber um ano de referência explícito, representado por quatro algarismos.

O ano não deverá ser abreviado.

Exemplo:

- 2026 permanece 2026.
- Não utilizar 26 em substituição a 2026.

A proposta recomenda que o ano de referência seja um parâmetro do cálculo, permitindo consultar anos diferentes sem depender exclusivamente do relógio do sistema.

### 5.1. Limites de consulta

As fontes consultadas não estabelecem uma restrição clara para consultas anteriores ao nascimento.

Proposta de produto:

- Permitir consulta a partir do ano civil do nascimento.
- Permitir consulta de anos posteriores.
- Não oferecer anos anteriores ao nascimento no MVP.

Essa restrição é uma decisão de escopo do produto, não uma regra metodológica declarada por Decoz.

A validação do intervalo deverá ser independente da fórmula matemática.

## 6. Fronteira temporal e influência

As páginas atuais de Decoz associam o cálculo ao ano civil, de janeiro a dezembro, mas descrevem uma influência sobreposta entre ciclos.

As fontes não estabelecem uma data exata e universal para o início e o fim da influência.

Também não apresentam uma fórmula verificável que transforme o Caminho de Vida em uma data de transição.

### Política proposta

O MVP deverá:

1. Calcular o Ano Pessoal para um ano civil explícito.
2. Identificar claramente o ano civil consultado.
3. Apresentar o resultado como Ano Pessoal associado àquele ano.
4. Explicar que a influência pode se sobrepor aos ciclos vizinhos.
5. Não determinar automaticamente um único Ano Pessoal vigente em uma data específica.
6. Não afirmar que a influência começa exclusivamente em 1.º de janeiro.
7. Não afirmar que a influência começa no aniversário.
8. Não calcular uma cúspide individual.

A descrição da influência poderá ser apresentada como contexto metodológico, sem transformá-la em uma regra de calendário.

### 6.1. Duração da cúspide

As fontes atuais apresentam descrições diferentes:

- Página de previsão: sobreposição variável, com exemplo de um nascimento em fevereiro.
- Página do Número de Sol: influência que começa aproximadamente um mês antes do fim do ano anterior, com início e término exatos dependentes do Caminho de Vida.
- Livro de 2002, conforme registro anterior da ADR 0022, páginas 180–181: cúspide de três meses. Essas páginas não foram reconsultadas na investigação de P14.

Como essas descrições não foram reconciliadas, nenhuma duração será adotada como regra operacional do MVP.

## 7. 29 de fevereiro, hora e fuso

As páginas atuais de Decoz consultadas não estabelecem regras específicas para:

- Nascimentos em 29 de fevereiro.
- Hora de nascimento.
- Fuso horário.
- Transição exata da influência.

Proposta:

Esses elementos não participarão do cálculo do Ano Pessoal no MVP.

A fórmula utilizará apenas o mês e o dia de nascimento registrados e o ano civil de referência.

Não serão importadas regras dos Ciclos de Vida, dos Pináculos ou da metodologia de Machado/ABRAN.

## 8. Relação com outros indicadores

O Ano Pessoal não dependerá matematicamente de:

- Ciclos de Vida.
- Pináculos.
- Desafios.

A relação contextual entre os Anos Pessoais 9 e 1 e os Pináculos permanecerá subordinada à ADR 0025, sem governar a transição dos Pináculos.

### Mês Pessoal e Dia Pessoal

Decoz descreve o Mês Pessoal como derivado do Ano Pessoal e do mês civil.

O Dia Pessoal também é descrito como derivado do Mês Pessoal ou do Ano Pessoal e do dia civil.

Esses indicadores serão investigados em P15.

Esta proposta não aprova suas fórmulas, reduções ou fronteiras temporais.

## 9. Comparação com Machado/ABRAN

A transcrição consultada de Roberto Machado, *Numerologia Pitagórica*, 6.ª edição, 2014, apresenta diferenças em relação a Decoz:

- Fórmula baseada na soma das partes reduzidas.
- Possibilidade de preservação de 11 e 22.
- Ano de referência de quatro algarismos.
- Ciclo de aniversário a aniversário.
- Transição associada à hora do nascimento.

Essas regras não serão importadas para o motor Decoz.

A comparação permanece documental e secundária, com a ressalva de que a transcrição de 2014 não foi cotejada com o exemplar impresso.

## 10. Apresentação ao usuário

A interface poderá apresentar:

Ano Pessoal 3 — Ano de referência 2026

Texto explicativo sugerido:

"O Ano Pessoal é calculado a partir do mês e do dia de nascimento e do ano civil consultado. Na metodologia de referência, a influência dos ciclos pode apresentar sobreposição entre o ano anterior e o seguinte. Por isso, este mapa apresenta o número associado ao ano civil, sem estabelecer um dia exato de início ou término da influência."

A redação definitiva dos significados dos números de 1 a 9 ficará reservada para P18.

## 11. Consequências técnicas

Se aprovada:

- Implementar uma função independente para Ano Pessoal.
- Receber mês, dia e ano de referência como parâmetros.
- Utilizar a soma integral como trilha canônica.
- Registrar soma original, sequência de redução, resultado final e versão metodológica.
- Não preservar números mestres.
- Não implementar cálculo de cúspide.
- Não implementar seleção automática de Ano Pessoal vigente.
- Não implementar Mês Pessoal ou Dia Pessoal nesta etapa.
- Manter o bloqueio de cálculo até a aprovação metodológica global.

## 12. Decisões solicitadas

1. Aprovar a soma integral como trilha canônica.
2. Aprovar resultado final sempre entre 1 e 9, reduzindo 11, 22 e 33.
3. Aprovar ano de referência explícito de quatro algarismos.
4. Aprovar a restrição de consultas a partir do ano de nascimento.
5. Aprovar a apresentação do número associado ao ano civil sem determinar automaticamente a vigência em uma data.
6. Não implementar cúspide variável no MVP.
7. Manter 29 de fevereiro, hora e fuso fora da fórmula.
8. Reservar Mês Pessoal e Dia Pessoal para P15.
9. Reservar interpretações dos números para P18.
10. Preservar integralmente as ADRs já aceitas.

Estado: aprovada em 07/12/2026. A formalização é a ADR [0026](../decisions/0026-ano-pessoal.md). As dez decisões acima foram aceitas como escritas. Nenhum código ou cálculo foi implementado.
