# Decisões

Decisões aceitas ficam nesta pasta, em ordem numérica. Uma decisão pendente não ganha arquivo aqui: ela permanece em [METHODOLOGY_SPEC.md](../METHODOLOGY_SPEC.md) ou na lista de pendências de [ARCHITECTURE.md](../ARCHITECTURE.md) até ser escolhida.

## Formato

```text
docs/decisions/0007-titulo-curto.md
```

Cada arquivo informa status, data, contexto, decisão e consequências. Status possíveis: `Aceita`, `Substituída`. Uma decisão substituída aponta a nova.

## Índice

| ID | Título | Status |
| --- | --- | --- |
| [0001](0001-monolito-modular.md) | Monólito modular | Aceita |
| [0002](0002-stack-e-testes.md) | Stack inicial e testes nativos | Aceita |
| [0003](0003-postgresql-proprio.md) | PostgreSQL exclusivo | Aceita |
| [0004](0004-motor-bloqueado.md) | Motor bloqueado até a metodologia | Aceita |
| [0005](0005-privacidade-do-caderno.md) | Privacidade do Caderno | Aceita |
| [0006](0006-pagamentos-por-adaptadores.md) | Pagamentos por adaptadores | Aceita |
| [0007](0007-internacionalizacao-inicial.md) | Internacionalização inicial sem biblioteca | Aceita |
| [0008](0008-nome-de-nascimento.md) | Nome de nascimento e duas grafias | Aceita |
| [0009](0009-classificacao-do-y.md) | Classificação do Y confirmada pela pessoa | Aceita |
| [0010](0010-w-e-resultado-vazio.md) | W consoante no MVP e resultado vazio | Aceita |
| [0011](0011-reducao-por-indicador.md) | Redução por indicador e soma integral do nome | Aceita |
| [0012](0012-normalizacao-do-nome.md) | Normalização do nome | Aceita |
| [0013](0013-tabela-pitagorica.md) | Tabela pitagórica A–Z | Aceita |
| [0014](0014-piramide-pos-mvp.md) | Pirâmide Numerológica como camada pós-MVP do Mapa | Aceita |
| [0015](0015-inventario-de-vogais.md) | Inventário de vogais e classificação ortográfica | Aceita |
| [0016](0016-reducao-expressao-alma-personalidade.md) | Redução de Expressão, Alma e Personalidade | Aceita |
| [0017](0017-estados-dos-indicadores-do-nome.md) | Estados dos indicadores do nome | Aceita |
| [0018](0018-data-de-nascimento.md) | Data de nascimento | Aceita |
| [0019](0019-caminho-de-vida.md) | Caminho de Vida | Aceita |
| [0020](0020-dia-de-nascimento.md) | Dia de Nascimento — política de cálculo e preservação de mestres | Aceita |
| [0021](0021-ciclos-de-vida.md) | Ciclos de Vida — estrutura, redução e duração | Aceita |
| [0022](0022-pinaculos.md) | Pináculos — estrutura, redução e duração | Aceita |
| [0023](0023-desafios.md) | Desafios — estrutura e redução | Aceita |
| [0024](0024-temporalidade-dos-desafios.md) | Desafios — temporalidade no MVP | Aceita |
| [0025](0025-temporalidade-dos-pinaculos.md) | Temporalidade dos Pináculos no MVP | Aceita |
| [0026](0026-ano-pessoal.md) | Ano Pessoal — cálculo e apresentação no MVP | Aceita |
| [0027](0027-mes-pessoal-e-dia-pessoal.md) | Mês Pessoal e Dia Pessoal — cálculo e apresentação no MVP | Aceita |
| [0028](0028-recorte-do-trimestre.md) | Recorte do Trimestre no Relatório de Ciclos | Aceita |
| [0029](0029-politica-editorial.md) | Política Editorial e Organização das Interpretações | Aceita |
| [0030](0030-apresentacao-interpretativa-das-faixas-dos-desafios.md) | Apresentação interpretativa das faixas dos Desafios | Aceita |
| [0031](0031-implementacao-interna-do-motor.md) | Implementação interna do motor, sem liberar a aplicação | Aceita |

## Ainda sem decisão

A decisão 0031 autoriza só o código interno dos sete indicadores. Não altera `METHODOLOGY_STATUS`, não exporta cálculo e não aceita a P20. A proposta de revisão da P20 está em [P20_VERSIONING_PROPOSAL.md](../methodology/P20_VERSIONING_PROPOSAL.md) e também não a aceita.

A política de redução dos indicadores ainda abertos, a redação dos demais verbetes de P18-A, a especificação de P18-B, o esquema de versão, preços, autenticação, ORM, PDF, provedores de pagamento, roteamento de idioma, hospedagem e assistente de IA.

As decisões 0008 a 0013 e 0015 a 0030 não marcam a metodologia inteira como aprovada. O motor permanece `pending`. Expressão, Alma, Personalidade, a data de nascimento, o Caminho de Vida, o Dia de Nascimento, os Ciclos de Vida, os Pináculos, a apresentação temporal dos Pináculos, a estrutura matemática dos Desafios, a apresentação temporal dos Desafios, o Ano Pessoal, o Mês Pessoal, o Dia Pessoal, o recorte do trimestre e a política editorial estão especificados. A decisão 0017 só nomeia os estados dos indicadores do nome. A decisão 0024 não escolhe um desafio vigente: o MVP mostra os quatro números e o principal. A decisão 0030 acrescenta referências interpretativas de idade e não escolhe um desafio vigente. Não altera a conta da decisão 0023 e não substitui a decisão 0024. A decisão 0025 não escolhe um Pináculo vigente: o MVP mostra os quatro números e os marcos `T`, `T + 9` e `T + 18`. A decisão 0026 não escolhe um Ano Pessoal vigente: o MVP mostra o número do ano civil consultado. A decisão 0027 não escolhe um Mês Pessoal nem um Dia Pessoal vigente: mostra o número do mês civil e do dia civil consultados, sem cúspide individual. A restrição de consulta a partir do ano de nascimento é de produto, nas decisões 0026 e 0027, e não é regra de Decoz. A decisão 0019 não transfere a lista de mestres do Caminho. A decisão 0020 não transfere a lista do Dia de Nascimento. A decisão 0021 tem a própria lista: 11 e 22 permanecem, 33 segue para 6. A decisão 0022 tem a própria lista: 11, 22 e 33 permanecem nos componentes e nos resultados, e o Caminho mestre é reduzido só na duração. A decisão 0023 tem a própria lista: nos Desafios, 11, 22 e 33 são reduzidos antes da diferença. A decisão 0025 não altera a fórmula nem as durações da decisão 0022. A decisão 0026 tem a própria lista: no Ano Pessoal, 11, 22 e 33 seguem até um dígito. A decisão 0027 tem a própria lista: no Mês Pessoal e no Dia Pessoal, 11, 22 e 33 seguem até um dígito. Dezembro entra como 12 por convenção de trilha desta decisão. A decisão 0028 não cria lista: o trimestre civil agrupa três Meses Pessoais e não tem número próprio. A pessoa escolhe o trimestre. A data atual não o seleciona. Os limites de consulta são os das decisões 0026 e 0027. O dia 29 de fevereiro não move fevereiro do primeiro trimestre. A decisão 0029 organiza o catálogo e não redige verbete. Não altera fórmula. O lote-piloto de P18-A está na versão 0.5. Em 07/12/2026 o usuário aprovou os textos de Caminho de Vida 7, Expressão 7, Ano Pessoal 7 e Desafio 0. Em 08/12/2026 aprovou o texto integral do Caminho de Vida 11 na versão 0.5. Essas aprovações não publicam o catálogo. P18-B continua sem especificação.

A decisão 0014 é de escopo. A Pirâmide Numerológica fica para depois do MVP, como camada complementar do Mapa. Preço, acesso e lugar do módulo esperam essa fase. A metodologia pitagórica não muda.
