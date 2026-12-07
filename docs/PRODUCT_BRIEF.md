# Produto — Numerologia

Status deste documento: visão confirmada para o início do produto. Preços, provedores e prioridade comercial de mercado continuam pendentes.

## O que é

Numerologia é uma plataforma online de autoconhecimento. A primeira metodologia é a numerologia pitagórica. O produto será comercializado internacionalmente.

A plataforma tem dois produtos e um módulo permanente:

| Peça | Natureza | Situação |
| --- | --- | --- |
| Mapa Numerológico Integral | Compra única | Previsto, não implementado |
| Ciclos | Acompanhamento trimestral | Previsto, não implementado |
| Caderno de Integração | Módulo privado e permanente do usuário | Fronteira de domínio criada; persistência pendente |

A Pirâmide Numerológica não é um terceiro produto. É uma camada futura do Mapa, exclusiva de uma fase pós-MVP.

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

## Mapa Numerológico Integral

Relatório aprofundado, entregue em PDF, de compra única. O conteúdo previsto é:

- Caminho de Vida
- Expressão
- Alma
- Personalidade
- Dia de nascimento
- Ciclos de vida
- Pináculos
- Desafios
- Interpretação integrada
- Síntese de autoconhecimento

O PDF definitivo não faz parte desta etapa. As regras matemáticas desses itens estão em [METHODOLOGY_SPEC.md](METHODOLOGY_SPEC.md) e ainda não foram aprovadas.

A lista acima é o Mapa pitagórico. A Pirâmide Numerológica não faz parte dela.

## Pirâmide Numerológica

Segunda camada de aprofundamento do Mapa Numerológico Integral. A fase é exclusiva pós-MVP. Decisão de escopo em [0014](decisions/0014-piramide-pos-mvp.md).

- O Mapa desta fase permanece o relatório pitagórico.
- A pirâmide não entra no motor pitagórico.
- As regras matemáticas da pirâmide ficam fora da especificação pitagórica.
- A integração futura é um módulo complementar do Mapa, não um produto separado.
- Quem já possui o Mapa pode recebê-la como aprofundamento adicional.
- Preço, texto e mecanismo de acesso esperam essa fase.

## Ciclos

Acompanhamento trimestral. O conteúdo previsto é:

- Ano pessoal
- Mês pessoal
- Análise dos três meses do trimestre
- Pináculo e desafio vigentes
- Relatório trimestral
- Caderno de Integração
- Histórico de reflexões
- Revisão de ciclo
- Intenções pessoais

A definição de trimestre — civil, a partir do aniversário ou a partir da compra — está pendente. Enquanto isso, o domínio de assinatura apenas registra que o produto é recorrente e trimestral.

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

## Fora desta etapa

- Cobrança real
- Assinatura operando
- Contas e autenticação
- Cálculos numerológicos
- Textos interpretativos
- PDF definitivo
- Assistente de IA
- Astrologia
- Pirâmide Numerológica

## Pendências de produto

- Preço do Mapa e preço do Ciclos em BRL, PYG e USD
- Provedor de pagamento para cada moeda
- Prioridade de lançamento entre os mercados
- Definição operacional de trimestre
- Se “revisão de ciclo” e “revisão trimestral” são o mesmo registro
- Textos-guia dos registros orientados
- Catálogo de temas de reflexão ligados a cada relatório
- Retenção, exportação e exclusão de dados pessoais
- Provedor e limites do assistente
