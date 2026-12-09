# Modelo de dados

Este documento mistura o modelo conceitual do produto com o estado atual do MVP comercial.

O esquema físico comercial (usuários, sessões, análises de demonstração, pedidos, auditoria) está em `db/migrations/` e é aplicado com `npm run db:migrate`. Acesso via SQL direto (`pg`), sem ORM. Ver [OPS_POSTGRES.md](OPS_POSTGRES.md).

A persistência metodológica definitiva (snapshot com `methodologyVersion` / `calculationVersion`) continua bloqueada pelo gate e pela P20.

## Princípios

- Um banco PostgreSQL próprio deste repositório. Ver [ARCHITECTURE.md](ARCHITECTURE.md).
- Registro pessoal pertence a uma pessoa e nasce privado.
- Relatório guarda a versão da metodologia e a versão do cálculo com as quais foi produzido.
- O Caderno não tem coluna de autoria para o assistente. A autora do registro é a pessoa usuária.
- O assistente, no futuro, recebe uma cópia explícita do que a pessoa enviar. Essa interação não atualiza o registro.
- Astrologia futura não reaproveita as tabelas internas do cálculo pitagórico. Ela pode compartilhar usuário, relatório carimbado e caderno.

## Visão

```mermaid
erDiagram
  User ||--o{ NotebookEntry : owns
  User ||--o{ Report : receives
  Report }o--|| MethodologyVersion : stamped-with
  Report }o--|| CalculationVersion : stamped-with
  NotebookEntry }o--o| Report : may-reference
```

## User

Conta da pessoa. Autenticação pendente, então credencial, sessão e provedor de identidade não estão modelados.

Campos conceituais mínimos, quando a conta existir:

- identificador
- data de criação

Preferência de idioma é um campo provável (`pt`, `es` ou `en`). Ainda não está fechado se ela mora na conta ou só na interface.

## MethodologyVersion e CalculationVersion

Registros imutáveis, publicados só depois que o esquema da pendência P20 existir.

Cada um guarda, no mínimo:

- identificador da versão
- família metodológica (`pythagorean` na primeira família)
- data em que passou a valer
- referência à decisão que a aprovou

Nenhuma versão é inserida enquanto a metodologia estiver pendente.

## Report

Documento gerado para uma pessoa. Produtos previstos: `integral-map` e `cycles`.

Um relatório guarda:

- dono
- produto
- versão da metodologia
- versão do cálculo
- instante de geração
- entradas já normalizadas, para auditoria
- resultado estruturado
- texto usado naquela versão, ou a chave desse texto

A forma do resultado e a trilha de auditoria dos indicadores ainda sem política continuam fora das colunas. Para Expressão, Alma e Personalidade, o resultado futuro usa quatro estados, sem criar tabela agora. Decisão em [0017](decisions/0017-estados-dos-indicadores-do-nome.md).

| Identificador | Leitura | Número |
| --- | --- | --- |
| `empty` | indicador sem letra aplicável | ausente. Não é 0 |
| `incomplete` | Y ainda sem confirmação | ausente |
| `calculated` | conta concluída, com ou sem redução a um dígito | presente, inclusive 11, 22 ou 33 preservados |
| `rejected` | entrada inválida, nos três indicadores | ausente |

O arquivo PDF é uma representação posterior do relatório. A fonte da verdade é o registro carimbado, não o arquivo.

Relatórios são privados do dono.

## NotebookEntry

Registro do Caderno de Integração.

| Campo | Regra já refletida no código |
| --- | --- |
| id | Obrigatório |
| ownerUserId | Obrigatório |
| kind | `free`, `guided`, `reflection-theme`, `intention` ou `quarterly-review` |
| body | Texto da pessoa. Pode ficar vazio nesta fronteira; tamanho mínimo não foi decidido |
| visibility | Sempre `private` na criação |
| author | Sempre `user` |
| createdAt | Data e hora em ISO-8601, base do histórico cronológico |
| themeId | Opcional. Liga o registro a um tema de relatório, quando o tema existir |
| perceptionLabel | Opcional. Rótulo livre definido pela pessoa, não uma lista do sistema |

“Revisão de ciclo” ainda não é um tipo separado. Falta decidir se ela é a mesma coisa que `quarterly-review`.

O histórico cronológico é a ordenação desses registros. Não é outra entidade.

Temas de reflexão e roteiros dos registros orientados são conteúdo editorial futuro. Não há tabela de temas enquanto os relatórios não existirem.

## Assinatura e pagamento

Ainda sem tabelas.

Quando existirem, a cobrança fica atrás de um adaptador. O registro interno guarda o produto, a moeda, o estado e a referência opaca do provedor. Não guarda o formato interno de um fornecedor específico, porque o fornecedor não foi escolhido.

Conceitos previstos, sem implementação:

- `integral-map`: compra única
- `cycles`: recorrência trimestral
- moedas `BRL`, `PYG` e `USD`
- nenhum preço

## O que este modelo não fixa

- Tipos SQL, chaves e índices
- UUID ou outro formato de identificador
- Criptografia de coluna
- Política de apagamento
- Tabelas de sessão
- Payload de webhook de pagamento
- Conversas com o assistente

Esses pontos esperam a etapa que for persistir cada um.
