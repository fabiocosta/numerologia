# 0005. Privacidade do Caderno

- Status: Aceita
- Data: 2026-12-06

## Contexto

O Caderno de Integração é privado e permanente. A pessoa define seus estados de percepção. Um assistente futuro não pode ler registros sozinho nem alterá-los.

## Decisão

`createNotebookEntry()` grava visibilidade `private` e autoria `user`. O tipo de entrada não aceita outro autor.

`assertUserAuthored()` rejeita qualquer autor que não seja `user`.

A percepção é um rótulo livre e opcional. Não há lista fechada do sistema.

Os tipos iniciais de registro são `free`, `guided`, `reflection-theme`, `intention` e `quarterly-review`.

## Consequências

Não existe caminho de código para o assistente criar ou modificar um registro. Persistência e telas ficam para depois da autenticação.

Se “revisão de ciclo” for diferente de “revisão trimestral”, isso vira uma decisão nova antes de ganhar outro tipo.
