# 0004. Motor bloqueado até a metodologia

- Status: Aceita
- Data: 2026-12-06

## Contexto

A família inicial é a numerologia pitagórica, mas as regras de redução, números mestres, nomes, datas, pináculos, desafios e ciclos não foram escolhidas. Inventar uma fórmula clássica como padrão contaminaria os testes e os relatórios.

## Decisão

`METHODOLOGY_ID` é `pythagorean` e `METHODOLOGY_STATUS` é `pending`.

`assertMethodologyApproved()` lança `MethodologyNotApprovedError`. O módulo não exporta função de cálculo.

Interpretações ficam em outro módulo, com catálogo vazio. Um carimbo de relatório exige as duas versões, e o formato dessas versões continua pendente.

## Consequências

A primeira implementação numérica só entra depois que a regra correspondente estiver escrita em `docs/METHODOLOGY_SPEC.md` e aceita em `docs/decisions`. Os testes atuais protegem o bloqueio, não uma aritmética provisória.
