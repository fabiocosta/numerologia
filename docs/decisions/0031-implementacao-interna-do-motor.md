# 0031. Implementação interna do motor

- Status: Aceita
- Data: 2026-12-09

## Contexto

A Fase 4 do roteiro dependia de autorização explícita para o código dos sete indicadores do MVP. Em 09/12/2026 o responsável pelo projeto autorizou essa implementação no interior do domínio. A autorização não publica resultado, não muda fórmula e não substitui as decisões já aceitas.

O portão público continua o da decisão [0004](0004-motor-bloqueado.md). As fórmulas continuam as de [0008](0008-nome-de-nascimento.md) a [0013](0013-tabela-pitagorica.md), [0015](0015-inventario-de-vogais.md) a [0019](0019-caminho-de-vida.md), [0021](0021-ciclos-de-vida.md) a [0025](0025-temporalidade-dos-pinaculos.md) e [0030](0030-apresentacao-interpretativa-das-faixas-dos-desafios.md), no recorte dos sete indicadores. A pendência P20 permanece sem identificador de versão.

## Decisão

O código interno em `src/domains/numerology/engine/internal/` pode calcular, testar e compor os sete indicadores:

- Expressão, Alma e Personalidade
- Caminho de Vida
- Ciclos de Vida
- Pináculos
- Desafios

`METHODOLOGY_STATUS` permanece `pending`. `assertMethodologyApproved()` continua a lançar enquanto o status não for `approved`. `engine/index.ts` não importa e não exporta o módulo interno.

A interface, a API e os relatórios não recebem número. Não há rota de cálculo, persistência definitiva nem identificador de versão da metodologia ou do cálculo. P20 não fica aceita. Nenhuma decisão anterior é alterada por este arquivo.

Ciclos, Pináculos e Desafios não escolhem indicador vigente. As faixas etárias da decisão 0030 não entram no motor. Indicadores fora desses sete grupos não são implementados.

## Consequências

Os casos de `docs/methodology/TEST_CASES.md` que cabem nesses sete indicadores podem ser automatizados. O script de teste resolve import relativo sem extensão só para o executor nativo do Node, porque a decisão [0002](0002-stack-e-testes.md) mantém o código de produção no estilo do Next.js. Esse gancho não muda a metodologia.

Uma decisão humana posterior, incluindo a resolução da P20, é que pode liberar resultado para a aplicação. Esta decisão não faz isso.
