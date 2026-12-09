# Roteiro do primeiro lançamento

O recorte está em [MVP_SCOPE.md](MVP_SCOPE.md). As ADRs 0001 a 0030 permanecem aceitas. Este roteiro não autoriza cálculo e não muda `METHODOLOGY_STATUS`.

As fórmulas de Dia de Nascimento, Ano Pessoal, Mês Pessoal, Dia Pessoal e trimestre também permanecem aceitas. Ficam fora da primeira entrega. P14 a P17 não estão mais em aberto. O que este roteiro adia é a presença delas no produto inicial, não a regra.

A etapa em curso é a fase 2, junto com o que da fase 1 ainda depende de pessoa: nome comercial e P20. A fase 3 pode andar em paralelo. A implementação interna do motor foi autorizada pela decisão [0031](decisions/0031-implementacao-interna-do-motor.md). Essa autorização não aceita a P20, não libera resultado na aplicação, não libera persistência definitiva e não altera `METHODOLOGY_STATUS`. Disponibilização dos cálculos, persistência e publicação comercial continuam decisões separadas.

## Fase 1 — Escopo e documentação

Objetivo: o repositório descrever o recorte de sete indicadores sem apagar as regras adiadas.

Entrega:

- [MVP_SCOPE.md](MVP_SCOPE.md), [PRODUCT_BRIEF.md](PRODUCT_BRIEF.md) e este roteiro alinhados
- Inventário editorial. A contagem vigente está em [REMAINING_ENTRIES_INVENTORY.md](methodology/REMAINING_ENTRIES_INVENTORY.md): no recorte, 35 aprovados, 43 propostos e 2 não iniciados. A contagem 24 / 54 / 2 é o retrato anterior à aprovação das onze Expressões e não é o estado atual
- Inconsistências antigas do roteiro anterior registradas aqui, não reescritas dentro das ADRs

Critério de saída: uma pessoa consegue dizer o que entra, o que fica para depois e o que já está aprovado.

Ainda depende de decisão humana, sem bloquear a redação: o nome comercial e a proposta de P20, que está no arquivo de escopo e não está aceita.

## Fase 2 — Conteúdo editorial

Objetivo: 80 verbetes em português, aprovados um a um.

Entrega, nesta ordem de eficiência:

1. Leitura humana dos Caminhos 2, 4, 6, 22 e 33, concluída por aprovação em 08/12/2026. Os Caminhos 2 e 4 estão na versão 0.2. Os Caminhos 6 e 22 estão na revisão 03. O Caminho 33 está no texto da 0.2 mantido na revisão 03. O registro é [LIFE_PATHS_BATCH_2_DECISION_RECORD.md](methodology/LIFE_PATHS_BATCH_2_DECISION_RECORD.md). Esta linha não abre o item seguinte.
2. Pesquisa de fonte de Alma, Personalidade e Ciclos de Vida. Os Pináculos 1 a 9 e 11 foram aprovados em 08/12/2026 na versão 0.5. O registro é [PINNACLES_ENTRIES_DECISION_RECORD.md](methodology/PINNACLES_ENTRIES_DECISION_RECORD.md). Esta linha não abre os Pináculos 22 e 33.
3. Redação com fonte já localizada: Desafios 1 a 8. Os Caminhos 1, 3, 5, 8 e 9 foram aprovados em 09/12/2026. O 5 está na revisão 01. O 8 está na revisão 02. O 9 está na versão 0.1. As Expressões 1, 2, 3, 4, 5, 6, 8, 9, 11, 22 e 33 foram aprovadas no mesmo dia, na versão 0.1. A Expressão 7 permanece a versão 0.2. O registro é [EXPRESSION_ENTRIES_DECISION_RECORD.md](methodology/EXPRESSION_ENTRIES_DECISION_RECORD.md). Esta linha não abre Alma nem Personalidade.
4. Redação dos quatro grupos pesquisados só se a pesquisa achar verbete, ou depois de uma decisão humana se não achar.

Critério de saída: os 80 textos estão `approved` no inventário e ainda podem estar fora do catálogo técnico até a versão existir.

Não fazer: tratar proposta como aprovação, copiar o Caminho para a Expressão, importar Machado, ou escrever P18-B.

## Fase 3 — Preparação técnica

Pode acompanhar a fase 2. Não calcula.

Objetivo: a aplicação guarda dono, nome original, nome normalizado e data, e sabe recusar cálculo.

Entrega:

- Conta e sessão, ainda sem cobrança
- Persistência dessas entradas
- Contratos de relatório que exigem as duas versões, como o carimbo já esboçado
- Testes que continuam provando o bloqueio da aplicação. Os casos do recorte têm cobertura no motor interno, sem saída para a aplicação
- Especificação da representação do PDF, se ele permanecer no lançamento

Critério de saída: a API pública do motor não exporta cálculo. `assertMethodologyApproved()` continua lançando erro. O código interno autorizado pela decisão 0031 não é importado pela aplicação e não conta como entrega desta fase.

## Fase 4 — Motor de cálculo

A implementação interna dos sete indicadores foi autorizada pela decisão [0031](decisions/0031-implementacao-interna-do-motor.md), com as regras já escritas. A P20 não era pré-condição dessa autorização. A aritmética interna não depende dos 80 textos. O lançamento depende deles.

Essa autorização não aprovou a P20, não liberou resultados na aplicação, não liberou persistência definitiva e não alterou `METHODOLOGY_STATUS`.

Objetivo interno, já autorizado: os sete indicadores, determinísticos, com trilha, sem saída para a aplicação.

O que continua fora desta autorização, cada um por decisão humana própria:

- disponibilização de cálculos reais à aplicação
- preenchimento de versões, depois de a P20 ser aceita
- alteração de `METHODOLOGY_STATUS`
- persistência definitiva das análises
- publicação comercial

Critério do código interno: os casos de [TEST_CASES.md](methodology/TEST_CASES.md) do recorte passam no motor interno. Entrada inválida não produz número e não invalida o que a ADR manda preservar. A aplicação continua sem esses números.

## Fase 5 — Aplicação

Depende das fases 3 e 4, e dos textos aprovados que a tela for mostrar.

Objetivo: a pessoa informa o nome e a data, vê a análise e abre de novo o mesmo relatório.

Entrega:

- Fluxo de entrada sem campos novos
- Apresentação das idades e das faixas já aceitas, sem vigente automático
- Histórico das análises daquela conta
- PDF, enquanto a premissa do escopo não for retirada

Critério de saída: um relatório antigo abre com a metodologia e o cálculo gravados.

## Fase 6 — Validação e lançamento

Objetivo: os onze critérios de [MVP_SCOPE.md](MVP_SCOPE.md) estão verdadeiros.

Entrega:

- Suíte do recorte sem regressão
- Leitura final dos textos que a versão publica
- Conferência de que o nome comercial não promete indicador adiado
- Portão de venda separado: preço, provedor e cobrança, se a decisão for vender nesta mesma etapa

Critério de saída: a análise pode ser gerada. Vender é uma decisão adicional.

## Depois do primeiro lançamento

### Mapa Numerológico Integral

Dia de Nascimento, P18-B e a síntese. Não começa antes da especificação de P18-B.

### Ciclos

Ano Pessoal, Mês Pessoal, Dia Pessoal, trimestre e assinatura. As regras já aceitas não precisam ser reabertas para existirem. O produto espera a fase própria.

### Pirâmide Numerológica

Decisão de escopo em [0014](decisions/0014-piramide-pos-mvp.md). Continua fora deste roteiro.

## Fora do roteiro até decisão explícita

- Astrologia
- Aplicativo nativo
- Microsserviços
- Compartilhamento público do caderno
- Leitura automática de registros pelo assistente
- Indicadores adiados em [MVP_SCOPE.md](MVP_SCOPE.md)
