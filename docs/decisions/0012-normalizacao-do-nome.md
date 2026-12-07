# 0012. Normalização do nome

- Status: Aceita
- Data: 2026-12-06

## Contexto

P1 já tinha a fonte do nome e a preservação das duas grafias. Faltava o procedimento que produz a versão normalizada. O motor não passa a `approved` por esta decisão.

## O que já estava aceito

- O nome completo de nascimento é a referência. Partículas não são apagadas. [0008](0008-nome-de-nascimento.md).
- O original e a versão normalizada são ambos guardados. [0008](0008-nome-de-nascimento.md).
- A soma do nome é integral. Separar palavras não muda o total. [0011](0011-reducao-por-indicador.md).

## Decisão nova

A versão de cálculo é produzida assim. A cadeia original não entra nestes passos.

1. Aplicar Unicode NFD.
2. Remover marcas da categoria `Mn`.
3. Converter a maiúsculas pela conversão padrão do Unicode, sem usar a língua da interface. Antes de aceitar o resultado, validar: a maiúscula de cada caractere precisa ser exatamente uma letra `A–Z`. Se a maiúscula aumentar o número de letras, ou não for uma letra `A–Z`, o cálculo é recusado.
4. Os únicos separadores sem valor são os espaços da categoria `Zs`, os hífens `U+002D`, `U+2010`, `U+2011`, `U+2013` e `U+2014`, e os apóstrofos `U+0027`, `U+2019`, `U+2018` e `U+02BC`. Palavra vazia é descartada.
5. Fora esses separadores, só `A–Z` segue. Qualquer outro caractere recusa o cálculo. Não há transliteração e não se usa NFKD.

`ß` não vira `SS`. `ﬁ` não vira `FI`. `ø`, `ł`, `æ`, letra larga e número romano tipográfico recusam. Não são aproximados.

Caractere de formato que não esteja na lista de separadores também recusa. A sugestão de apagá-lo em silêncio não foi aprovada.

## Consequências

P1 fica resolvida. P3 não fica: a tabela e a normalização não dizem quais bases são vogais.

Ponto, vírgula e ponto médio não são separadores. `Jr.` é recusado enquanto o ponto estiver na cadeia.

Esta decisão não libera o motor.
