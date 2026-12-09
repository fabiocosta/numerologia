# P20. Proposta de versionamento da metodologia e dos cálculos

- Status: Proposta, não aceita
- Data: 2026-12-09
- Revisão de clareza: 2026-12-09. Esta revisão não aceita a P20.

Esta proposta não aprova a P20. Não muda `METHODOLOGY_STATUS`. Não preenche versão no motor, no carimbo nem no catálogo. A aprovação continua humana.

O esboço da seção 4 de [MVP_SCOPE.md](../MVP_SCOPE.md) não está aceito. Os exemplos `pythagorean-mvp-0` e `engine-0` não são adotados. As marcas editoriais `0.1`, `0.2`, `0.5` e `revisão 01`, `02` e `03` continuam rótulos de lote. Não são `methodologyVersion`. Isso já está dito em [REMAINING_ENTRIES_INVENTORY.md](REMAINING_ENTRIES_INVENTORY.md).

## O que já está decidido

- O identificador da família é `pythagorean`. A decisão está em [0004](../decisions/0004-motor-bloqueado.md).
- `METHODOLOGY_STATUS` é `pending`. `assertMethodologyApproved()` bloqueia a aplicação. O módulo público não exporta cálculo. Decisões [0004](../decisions/0004-motor-bloqueado.md) e [0031](../decisions/0031-implementacao-interna-do-motor.md).
- Há dois conceitos distintos: versão da metodologia e versão do cálculo. O carimbo de relatório exige os dois textos preenchidos e não escolhe o formato. Decisão [0004](../decisions/0004-motor-bloqueado.md), princípios 5 e 6 de [PRODUCT_BRIEF.md](../PRODUCT_BRIEF.md), e a seção P20 de [METHODOLOGY_SPEC.md](../METHODOLOGY_SPEC.md).
- O formato, a regra de incremento, se as versões andam juntas e o que um relatório antigo mostra continuam em aberto na mesma seção P20.
- A trilha de cada indicador já tem campos obrigatórios. O nome está em P19 e nas ADRs [0008](../decisions/0008-nome-de-nascimento.md), [0009](../decisions/0009-classificacao-do-y.md), [0016](../decisions/0016-reducao-expressao-alma-personalidade.md) a [0028](../decisions/0028-recorte-do-trimestre.md). A versão da metodologia entra nessas trilhas. A versão do cálculo está nomeada na trilha do Caminho de Vida. O formato dos dois identificadores não está.
- Os textos, quando existirem, são endereçados por metodologia, versão, tema, número e idioma. Aprovação editorial não altera fórmula. Decisão [0029](../decisions/0029-politica-editorial.md).
- A decisão [0031](../decisions/0031-implementacao-interna-do-motor.md) autoriza o código interno dos sete indicadores. Não publica número, não cria identificador de versão e não aceita a P20.
- A forma física da persistência não está decidida. A arquitetura diz que as colunas esperam essa etapa. Não há tabela nem análise gravada.
- O catálogo técnico está vazio. `createReportVersionStamp()` não gera arquivo e não chama o portão. A arquitetura exige que um relatório futuro passe pelo portão antes do carimbo.

## O que esta proposta recomenda e ainda não está aceito

O formato, o incremento, o tratamento do significado interpretativo, a imutabilidade das análises antigas e o momento da primeira atribuição estão recomendados abaixo. Nenhum deles está aceito. O ato humano que autoriza a disponibilização continua por decidir. Esta proposta só diz o que esse ato faz com as versões, se for dado.

## 1. Objetivo

Dar a cada resultado futuro um par estável de versões, para que uma regra nova, uma mudança de significado ou uma correção de código não altere em silêncio o que já foi entregue.

O motor interno de hoje fica sem número publicado. A contagem só começa no ato humano que autorizar a disponibilização de cálculos reais à aplicação.

## 2. Princípios

1. `methodologyVersion` nomeia a especificação analítica aceita. `calculationVersion` nomeia a implementação computacional dessas regras. Os contadores são independentes.
2. Uma análise gravada é imutável. Versão nova não recalcula a anterior.
3. Refazer uma análise cria outro registro. O antigo permanece.
4. O código interno autorizado pela decisão 0031 não é uma versão publicada.
5. Rótulo editorial de lote não entra no carimbo.
6. Ortografia não vira metodologia nova. Mudança de fórmula ou de significado interpretativo vira. Não há terceiro identificador para o texto.
7. Esta proposta não liga o portão, não abre a interface e não desenha tabela.

## 3. Identificadores e formatos

Os valores são textos de um inteiro positivo: `1`, `2`, `3`. Sem prefixo, sem data e sem sufixo `mvp`.

`methodologyId` já guarda `pythagorean`. A versão não repete esse nome.

`methodologyVersion` é a versão da especificação analítica. Ela cobre, juntas:

- as regras metodológicas
- as fórmulas e os critérios de cálculo
- as políticas de redução e de preservação numérica
- as regras de interpretação
- o significado dos indicadores e dos resultados apresentados

Uma alteração interpretativa relevante muda essa especificação. Não é tratada como correção editorial de lote.

`calculationVersion` é a implementação computacional das regras aprovadas. Identifica qual código executou a especificação. Não nomeia o significado do resultado.

| Identificador | O que fixa | Primeiro valor |
| --- | --- | --- |
| `methodologyVersion` | A especificação analítica que produziu os números e o significado apresentado | `1` |
| `calculationVersion` | A implementação computacional que executou essa especificação | `1` |

Os dois primeiros valores são atribuídos no primeiro ato humano que autorizar a disponibilização de cálculos reais à aplicação. A persistência definitiva pode ainda não estar habilitada. O mesmo ato designa o código que passa a ser `calculationVersion` `1` e a especificação que passa a ser `methodologyVersion` `1`.

- O motor interno atualmente implementado não recebe essas versões.
- A existência de cálculos internos não inicia a contagem.
- Nenhum resultado pode ser disponibilizado à aplicação sem a autorização humana correspondente.
- A atribuição inicial não autoriza, por si só, persistência definitiva, geração de relatórios nem publicação comercial.

Disponibilização e persistência são atos diferentes. Um resultado pode chegar à aplicação com o par `1` / `1` antes de existir registro histórico. Quando a persistência for autorizada, o registro guarda o par da disponibilização que o produziu. Gravar não cria versão nova.

Não há versão `0`.

Não há terceiro identificador no MVP. O catálogo continua na chave já decidida: metodologia, `methodologyVersion`, tema, número e idioma. A decisão 0029 não pede outro eixo. O significado publicado entra em `methodologyVersion`; a redação sem mudança de sentido não.

## 4. Regras de incremento

### methodologyVersion

Sobe uma unidade quando uma ADR aceita muda pelo menos um destes pontos:

- fórmula de indicador
- critério de redução
- lista ou lugar de preservação de 11, 22 ou 33
- normalização do nome
- política de confirmação do Y, inclusive qualquer inferência automática que hoje é proibida
- duração, marco ou fronteira que altere número, idade ou data de fronteira já especificados

Também sobe quando muda uma regra de interpretação, o significado de um indicador ou o significado publicado de um resultado, e quando um verbete publicado é substituído por outro. Isso é mudança da especificação analítica, não correção editorial. A versão antiga do catálogo continua endereçável. Análise antiga não recebe o texto novo.

Não sobe quando:

- a correção é ortográfica ou de redação sem mudança de sentido
- um verbete de número já previsto é publicado pela primeira vez
- a tradução para espanhol ou inglês conserva o sentido do português aprovado, como manda a decisão 0029
- o código é reorganizado sem mudar resultado nem trilha
- entra teste, comentário ou texto de interface que não mostra número novo

### calculationVersion

Sobe uma unidade quando o código muda um resultado observável, um estado `empty`, `incomplete`, `calculated` ou `rejected`, ou um campo de trilha já exigido pela ADR, para uma entrada que a especificação analítica já definiu. A regra e o significado não mudaram.

Isso inclui correção de bug que altera número que tinha sido entregue errado. A regra não mudou: `methodologyVersion` fica. O código corrigido ganha `calculationVersion` nova.

Não sobe em refatoração, desempenho ou rearranjo interno que deixe os mesmos números e a mesma trilha nos casos documentados.

Os dois contadores não precisam ser iguais. Uma correção de código sobe só o cálculo. Uma mudança de sentido do texto sobe só a metodologia, se o número não mudar. Uma ADR que muda fórmula sobe a metodologia e, porque o código que a aplica produz outros números, também sobe o cálculo. As análises novas usam o par novo. As antigas guardam o par antigo.

## 5. Estrutura mínima da análise histórica

Um registro, quando a persistência existir, guarda de uma vez:

- identidade estável da análise, distinta das versões
- `methodologyId`: `pythagorean`
- `methodologyVersion`
- `calculationVersion`
- nome original e nome normalizado
- classe confirmada de cada Y, com a posição no nome normalizado, para que a classe de uma ocorrência não passe a outra
- data recebida e data normalizada, ou a ausência de data
- estado e trilha de cada indicador do recorte, como P19 e as ADRs já exigem
- números resultantes, só onde o estado é `calculated`; `empty` não vira 0
- os parágrafos interpretativos mostrados, copiados no registro, com tema, número e idioma

A trilha do Caminho continua com as duas versões, como P19 já pede. As outras trilhas continuam com a versão da metodologia. O par na raiz do registro cobre o relatório inteiro. Esta proposta não cria campo matemático novo.

Ficam de fora do registro mínimo: pináculo vigente, desafio vigente e ciclo vigente automático. Se no futuro houver data de consulta, a trilha de ciclo segue a ADR 0021. O versionamento não escolhe esse vigente.

A forma das colunas continua fora desta proposta.

Análise nova, depois de uma versão publicada, não altera a anterior. Pode apontar para ela como origem. As duas convivem.

## 6. Política de correções

| Situação | methodologyVersion | calculationVersion | Análise antiga |
| --- | --- | --- | --- |
| Bug matemático: o código divergiu da regra já aceita | permanece | sobe | permanece com os números originais; não é recalculada |
| Correção técnica sem mudança de resultado nem de trilha | permanece | permanece | permanece |
| ADR nova que muda regra | sobe | sobe, porque os números novos são outros | permanece na versão antiga |
| Ortografia ou redação sem mudança de sentido | permanece | permanece | guarda o texto que foi salvo; o catálogo novo pode corrigir a redação para análises futuras |
| Substituição do sentido de um verbete | sobe | permanece, se o número não mudar | permanece, com o texto salvo e a versão antiga |

Não se recalcula o arquivo antigo em lote. A pessoa pode pedir uma análise nova. A antiga continua disponível.

Se uma `calculationVersion` posterior mostrar que números já gravados divergem da mesma metodologia, o registro antigo não é corrigido por dentro. A aplicação pode informar que existe cálculo mais novo. Essa informação não substitui o resultado. O texto desse aviso espera redação humana; não faz parte desta proposta.

## 7. Compatibilidade com as decisões existentes

Quatro momentos permanecem separados:

1. Motor interno. Já autorizado pela decisão 0031. Sem versão publicada e sem saída para a aplicação.
2. Disponibilização dos cálculos. Depende de aceitar a P20, de decisão humana que mude o status e de o módulo público passar a oferecer a leitura. Esta proposta não faz isso.
3. Persistência definitiva. Continua sem esquema. O carimbo existente só transporta os dois textos; não grava análise.
4. Publicação comercial. Preço, provedor e conta continuam fora. Pronta para calcular e pronta para vender seguem portões diferentes, como em [MVP_SCOPE.md](../MVP_SCOPE.md).

A decisão 0004 permanece: enquanto o status for `pending`, o módulo público não exporta cálculo. Aceitar esta proposta no futuro não muda o status sozinha.

A decisão 0031 autorizou a implementação interna do motor. Essa autorização não aceitou a P20, não liberou resultado na aplicação, não liberou persistência definitiva e não alterou `METHODOLOGY_STATUS`. O roteiro e a premissa de prazo do escopo foram alinhados a isso. Disponibilização, persistência e publicação comercial continuam decisões separadas. P20 continua pendente para o carimbo e para essa disponibilização.

## 8. Exemplos

Estes exemplos ilustram a política. Não atribuem versão ao código atual.

- O motor interno de 09/12/2026 não recebe `methodologyVersion` nem `calculationVersion`. Os cálculos internos não iniciam a contagem.
- O primeiro ato humano que autorizar cálculos reais na aplicação, se esta proposta estiver aceita, atribui `1` e `1`. Esse ato não grava análise, não gera relatório e não publica o produto.
- Um erro de implementação que mude o Caminho de uma data já especificada sobe o cálculo para `2` e mantém a metodologia em `1`. A análise feita com `1`/`1` continua com o número que tinha.
- Trocar a preservação de 33 nos ciclos, por ADR nova, sobe a metodologia para `2` e o cálculo para `3`. Análises em `1` não são refeitas.
- Corrigir um acento num verbete de Expressão, sem mudar o sentido, não sobe versão. A análise já gravada mostra o parágrafo que guardou.
- Reescrever o sentido do Caminho 7 sobe a metodologia. O número 7, se a fórmula não mudou, pode continuar no mesmo cálculo. Análises antigas não trocam o texto sozinhas.
- Publicar pela primeira vez o verbete de um número já previsto não sobe versão. Só análises novas podem mostrá-lo.

## 9. Critérios de aceitação

A P20 só fica resolvida quando uma pessoa aceitar esta proposta, ou uma revisão dela, e isso for registrado em decisão. Até lá:

- o status permanece `pending`
- o portão continua bloqueando a aplicação
- o motor interno continua sem publicar versão
- o catálogo continua vazio
- nenhuma análise é persistida com um identificador provisório

Na decisão que aceitar a política, precisam estar explícitos o formato inteiro, as regras de incremento e a imutabilidade da análise antiga.

## 10. Pendências que dependem de pessoa

1. Aceitar, ajustar ou recusar esta proposta.
2. Decidir, em ato separado, quando a aplicação pode receber cálculos reais. Só nesse ato os primeiros valores `1` e `1` passam a existir. Persistência, relatório e publicação comercial não entram nesse ato.
3. Redigir, se quiser, o aviso de que uma análise antiga foi produzida por cálculo depois corrigido. A política de não reescrever o original não depende desse texto.
4. Escolher a persistência e o PDF continua fora da P20, nas pendências já abertas da arquitetura e do escopo.
