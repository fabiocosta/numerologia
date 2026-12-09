# Produto — Numerologia

Status deste documento: visão de produto. Em 08/12/2026 o primeiro lançamento foi limitado a sete indicadores. O detalhe está em [MVP_SCOPE.md](MVP_SCOPE.md). Preços, provedores e prioridade de mercado continuam pendentes. O nome comercial desse primeiro lançamento também continua pendente.

## O que é

Numerologia é uma plataforma online de autoconhecimento. A primeira metodologia é a numerologia pitagórica. O produto será comercializado internacionalmente.

A primeira entrega comercial é um recorte de sete indicadores. Não é o Mapa Numerológico Integral e não é o acompanhamento trimestral. Entradas: nome completo de nascimento e data de nascimento.

| Peça | Natureza | Situação |
| --- | --- | --- |
| Primeiro lançamento, sete indicadores | Análise a partir do nome e da data | Escopo definido em 08/12/2026. Não implementado |
| Mapa Numerológico Integral | Compra única, versão posterior | Fora do primeiro lançamento |
| Ciclos | Acompanhamento trimestral, versão posterior | Fora do primeiro lançamento |
| Caderno de Integração | Módulo privado e permanente do usuário | Fronteira de domínio criada; persistência pendente. Não é necessário para gerar a primeira análise |

A Pirâmide Numerológica não é um terceiro produto. É uma camada futura do Mapa Integral, exclusiva de uma fase ainda posterior.

## Idiomas e moedas

Idiomas de interface confirmados:

- Português
- Espanhol
- Inglês

Moedas comerciais confirmadas:

- BRL
- PYG
- USD

O idioma inicial da interface técnica é o português. A ordem de prioridade dos mercados e os preços em cada moeda estão pendentes.

## Primeiro lançamento

Expressão, Alma, Personalidade, Caminho de Vida, Ciclos de Vida, Pináculos e Desafios. As regras são as ADRs já aceitas. P18-B não entra. Dia de Nascimento, Ano Pessoal, Mês Pessoal, Dia Pessoal e trimestre não entram. O catálogo deste recorte tem 80 verbetes. Quatro estão aprovados e não publicados. Cinco Caminhos estão propostos. Nenhum cálculo está implementado.

O PDF faz parte da entrega prevista, até decisão humana em contrário. O nome comercial será escolhido para não prometer o mapa integral.

## Mapa Numerológico Integral

Versão posterior. Relatório aprofundado, de compra única. Soma ao primeiro lançamento:

- Dia de nascimento
- Interpretação integrada
- Síntese de autoconhecimento

As regras matemáticas dos indicadores já decididos estão nas ADRs aceitas e em [METHODOLOGY_SPEC.md](METHODOLOGY_SPEC.md). O status global da metodologia continua `pending`: uma ADR aceita não libera o motor. A interpretação integrada e a síntese são P18-B, na decisão [0029](decisions/0029-politica-editorial.md), e ainda não têm texto.

Esta lista, junto com os sete indicadores do primeiro lançamento, é o Mapa pitagórico. A Pirâmide Numerológica não faz parte dela.

## Pirâmide Numerológica

Segunda camada de aprofundamento do Mapa Numerológico Integral. A fase é exclusiva pós-MVP. Decisão de escopo em [0014](decisions/0014-piramide-pos-mvp.md).

- O Mapa desta fase permanece o relatório pitagórico.
- A pirâmide não entra no motor pitagórico.
- As regras matemáticas da pirâmide ficam fora da especificação pitagórica.
- A integração futura é um módulo complementar do Mapa, não um produto separado.
- Quem já possui o Mapa pode recebê-la como aprofundamento adicional.
- Preço, texto e mecanismo de acesso esperam essa fase.

## Ciclos

Versão posterior ao primeiro lançamento. Acompanhamento trimestral. O conteúdo previsto é:

- Ano pessoal
- Mês pessoal
- Análise dos três meses do trimestre
- Os quatro Pináculos e os marcos de idade, sem seleção de um vigente
- Os quatro Desafios, com o terceiro identificado como principal, sem seleção de um vigente
- Relatório trimestral
- Caderno de Integração
- Histórico de reflexões
- Revisão de ciclo
- Intenções pessoais

O trimestre analisado é o trimestre civil escolhido pela pessoa, na decisão [0028](decisions/0028-recorte-do-trimestre.md). Os Pináculos e os Desafios seguem as decisões [0025](decisions/0025-temporalidade-dos-pinaculos.md) e [0024](decisions/0024-temporalidade-dos-desafios.md): os quatro resultados são apresentados e nenhum vigente é selecionado. O domínio de assinatura apenas registra que o produto é recorrente e trimestral. Se o período cobrado coincide com o trimestre consultado continua em aberto.

## Caderno de Integração

Módulo privado e permanente. Não é um terceiro produto cobrado. Deve permitir:

- Registros livres e orientados
- Temas de reflexão associados aos relatórios
- Estados de percepção definidos pelo usuário
- Intenções pessoais
- Revisões trimestrais
- Histórico cronológico

Os registros nascem privados. A pessoa usuária é a única autora. A forma de persistir o histórico fica para a etapa de caderno, depois de existir autenticação.

## Assistente de IA

Haverá um assistente opcional, acionado explicitamente pela pessoa usuária.

Regras já fechadas:

- O assistente não lê registros por conta própria.
- O assistente não cria nem altera registros.
- Só entra no contexto o que a pessoa escolher enviar.

Provedor, prompts e interface do assistente ficam para uma etapa posterior. Não há integração nesta base.

## Princípios confirmados

1. O motor numerológico será determinístico.
2. Cálculos terão testes automatizados.
3. As regras matemáticas ficam documentadas.
4. Interpretação e cálculo são módulos separados.
5. A metodologia é versionada.
6. Cada relatório preserva a versão do cálculo e a versão da metodologia.
7. Registros do Caderno são privados por padrão.
8. A IA não altera registros pessoais.
9. Pagamentos entram depois, por adaptadores.
10. Uma futura astrologia entra como outro domínio, sem fundir as metodologias.
11. A Pirâmide Numerológica aprofunda o Mapa numa fase posterior, sem misturar as regras com as do motor pitagórico.

## Fora do primeiro lançamento

- Dia de Nascimento, Ano Pessoal, Mês Pessoal, Dia Pessoal e trimestre
- P18-B, síntese e qualquer texto que dependa de indicador adiado
- Dívida cármica como capítulo, compatibilidade, família, ponte, maturidade e os demais indicadores nomeados em [MVP_SCOPE.md](MVP_SCOPE.md)
- O produto Ciclos e a assinatura
- Assistente de IA
- Astrologia
- Pirâmide Numerológica

Cobrança, conta e autenticação não são fórmula. Também não estão nos onze critérios de «análise pronta». Entram no portão de venda, descrito no mesmo arquivo de escopo. O cálculo continua bloqueado até autorização específica.

## Pendências de produto

- Nome comercial do primeiro lançamento
- Confirmar ou retirar o PDF desse lançamento
- Preço da primeira análise e, mais tarde, preço do Mapa Integral e do Ciclos em BRL, PYG e USD
- Provedor de pagamento para cada moeda
- Prioridade de lançamento entre os mercados
- Se o período cobrado na assinatura coincide com o trimestre civil consultado
- Se “revisão de ciclo” e “revisão trimestral” são o mesmo registro
- Textos-guia dos registros orientados
- Catálogo de temas de reflexão ligados a cada relatório
- Retenção, exportação e exclusão de dados pessoais
- Provedor e limites do assistente
