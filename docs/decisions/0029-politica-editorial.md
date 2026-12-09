# 0029. Política Editorial e Organização das Interpretações

- Status: Aceita
- Data: 2026-12-07

## Contexto

Em 07/12/2026 o usuário aprovou a estrutura editorial e os critérios da proposta 0.1 registrada em [INTERPRETATION_INVENTORY_PROPOSAL.md](../methodology/INTERPRETATION_INVENTORY_PROPOSAL.md). A aprovação organiza o catálogo e divide P18. Não redige verbete.

Esta decisão não altera as ADRs matemáticas. Não implementa catálogo e não muda o status global da metodologia.

## Decisão

### Catálogo

Os textos, quando existirem, são organizados por metodologia, versão, tema, número e idioma. O formato da versão continua em P20.

Cada indicador tem interpretação própria. O mesmo número em indicadores diferentes não compartilha automaticamente o mesmo texto.

Número mestre preservado pela ADR daquele indicador tem texto próprio. A raiz secundária pode ser explicada dentro do texto do mestre e não substitui a identidade dele.

Estado vazio e estado incompleto não recebem interpretação numérica. Não há texto para resultado que a ADR correspondente não aceite. Não há texto de trimestre, de dia de calendário como segundo resultado, de pináculo vigente nem de desafio vigente.

### Aprovação

Nenhum verbete entra no catálogo aprovado sem aprovação humana explícita. Uma pesquisa, uma proposta ou uma redação não aprovam nem publicam o texto. Cada texto tem estado editorial identificável. Aprovação editorial não altera fórmula nem decisão matemática.

### Combinações

Esta primeira leva não cria texto próprio para combinação de indicadores. A prioridade são os verbetes individuais. Combinação e leitura cruzada ficam na interpretação integrada, etapa posterior. Não se infere relação causal entre indicadores.

### Idiomas

O português é o idioma editorial de referência. Espanhol e inglês são adaptações fiéis do conteúdo aprovado em português. A adaptação não introduz interpretação nova, não omite distinção relevante e não modifica o sentido. Os três idiomas preservam equivalência conceitual. Conteúdo em inglês nas fontes de Decoz não se torna, por isso, texto do produto.

### Divisão de P18

P18 permanece uma só política editorial. Não vira duas metodologias.

P18-A é o catálogo individual: investigação e redação dos verbetes, organizados por indicador, número e idioma, com aprovação humana de cada conteúdo. Não inclui interpretação integrada. Esta decisão não inicia essa redação.

P18-B é a interpretação integrada e a síntese. É etapa posterior e terá regras editoriais próprias. Poderá identificar convergências, complementaridades e tensões entre indicadores. Não poderá inventar causalidade, diagnóstico psicológico nem afirmação determinista. A síntese reunirá os principais temas do mapa de maneira concisa. Nenhum texto dessa camada será criado antes da especificação e da aprovação dela.

### Escopo matemático

As ADRs matemáticas aceitas permanecem. Esta decisão não altera resultado, redução nem preservação de mestre. Não seleciona Pináculo vigente nem Desafio vigente. Os quatro resultados continuam os das decisões [0022](0022-pinaculos.md), [0023](0023-desafios.md), [0024](0024-temporalidade-dos-desafios.md) e [0025](0025-temporalidade-dos-pinaculos.md). Os estados dos indicadores continuam os das ADRs já aceitas.

Ficam fora do catálogo desta etapa: dívida cármica como capítulo, número de ponte, atitude, maturidade, essência, trânsitos, desafio diário e Pirâmide Numerológica.

## O que permanece em aberto

A redação de P18-A não começou. P18-B não tem especificação. O esquema de versão continua em P20. O catálogo permanece vazio.

## Consequências

P18 fica resolvida na política editorial. Não fica resolvida na redação. Nenhum verbete em português, espanhol ou inglês foi criado por esta decisão.

O inventário da proposta 0.1 permanece referência histórica. O catálogo aprovado não o amplia com os itens excluídos acima.

Esta decisão não libera o motor, não implementa cálculo nem catálogo e não muda `METHODOLOGY_STATUS`.

## Fora desta decisão

Redigir verbetes. Iniciar P18-A como etapa de redação. Especificar ou redigir P18-B. Implementar o catálogo. Alterar fórmula. Escolher o formato da versão.
