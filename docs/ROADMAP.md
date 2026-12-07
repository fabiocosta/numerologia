# Roteiro de implementação

Cada etapa termina antes da próxima começar a depender dela. Itens de etapas diferentes podem ser preparados em paralelo só quando não exigem uma decisão ainda aberta.

A etapa recomendada agora é a 1.

## 1. Fechamento da metodologia

Objetivo: transformar [METHODOLOGY_SPEC.md](METHODOLOGY_SPEC.md) em regras escritas, começando pelo que o Mapa precisa.

Entrega:

- Decisões P1–P13 e P18–P20 registradas em `docs/decisions`, com a redação da regra
- A especificação atualizada: cada item aprovado sai de “pendente” e ganha a regra literal
- P14–P17 podem ficar para a etapa 10 se o Mapa for implementado antes de Ciclos

Critério de saída: uma pessoa consegue implementar o cálculo a partir do texto, sem escolher uma variante.

Não fazer: código aritmético “provisório”.

## 2. Motor numerológico

Depende da etapa 1, no recorte aprovado.

Objetivo: cálculo determinístico em `numerology/engine`, ainda sem texto e sem PDF.

Entrega:

- Funções puras para os números cuja regra já estiver aceita
- `METHODOLOGY_STATUS` só muda para `approved` no recorte coberto
- Versões preenchidas conforme P20

Critério de saída: o mesmo nome e a mesma data produzem o mesmo resultado na versão publicada.

## 3. Testes matemáticos

Acompanha a etapa 2. Não é uma fase posterior solta.

Entrega:

- Casos de exemplo aprovados junto da metodologia, incluindo bordas de redução, letras acentuadas e datas
- Testes que falham se a regra documentada e o código divergirem

Critério de saída: cada número exposto pelo motor tem casos que saíram da especificação, não de uma suíte inventada no código.

## 4. Biblioteca de interpretações

Depende de P18 e das versões da etapa 1.

Objetivo: textos em português, espanhol e inglês, endereçados por metodologia, versão, tema, número e idioma.

Entrega:

- Catálogo em `numerology/interpretation`
- Busca que não calcula
- Ausência de texto para chave desconhecida, sem inventar fallback editorial

Critério de saída: trocar a versão da metodologia não reescreve o texto de um relatório já carimbado.

## 5. Mapa Integral

Depende das etapas 2, 3 e 4 no recorte do Mapa.

Objetivo: gerar o documento do Mapa e guardar o carimbo de versão.

Entrega:

- Montagem do relatório a partir do motor e da interpretação
- Persistência do carimbo e das entradas normalizadas
- PDF somente quando a representação estiver especificada; a escolha da biblioteca entra nessa hora, com justificativa

Critério de saída: um mapa antigo continua abrindo com a metodologia e o cálculo da época, mesmo depois de uma versão nova.

Esta etapa entrega o Mapa pitagórico. A Pirâmide Numerológica não entra na montagem, no motor nem no PDF.

## 6. Cadastro e autenticação

Pode ser desenhada em paralelo à metodologia. A persistência de dados pessoais espera esta etapa.

Objetivo: conta, sessão e autorização por dono.

Entrega:

- Decisão do mecanismo de autenticação
- Acesso negado ao recurso de outra pessoa
- Ainda sem cobrança

Critério de saída: um registro pessoal só é lido ou escrito pelo dono autenticado.

## 7. Caderno de Integração

Depende da etapa 6. Os tipos de registro já existem na fronteira de domínio.

Objetivo: caderno privado e permanente.

Entrega:

- Registros livres, orientados, temas, intenções e revisões trimestrais
- Percepção como rótulo livre da pessoa
- Histórico cronológico
- Nenhum caminho em que o assistente grave no caderno

Critério de saída: criar, listar e revisar registros não altera autoria nem visibilidade privada.

O assistente em si continua fora. Quando for feito, o contrato é: a pessoa aciona, escolhe o texto enviado, e o retorno não é gravado sozinho.

## 8. Pagamentos

Depende das etapas 5 e 6 para vender o Mapa. Preços e provedores precisam estar decididos.

Objetivo: cobrar por adaptadores, um por provedor, sem espalhar o fornecedor pelo domínio.

Entrega:

- Preços em BRL, PYG e USD
- Porta `PaymentProvider` implementada pelos adaptadores escolhidos
- Compra única do Mapa liberando o relatório daquela pessoa

Critério de saída: trocar ou acrescentar um provedor não muda motor, interpretação nem caderno.

## 9. Internacionalização

A base de catálogos `pt`, `es` e `en` já existe. Esta etapa completa a experiência.

Objetivo: a pessoa usa a interface e os relatórios no idioma escolhido.

Entrega:

- Decisão de roteamento de idioma
- Troca de idioma persistida, se a conta já existir
- Relatórios e caderno respeitando o idioma sem misturar metodologia

Critério de saída: os três idiomas cobrem a interface e os textos aprovados do produto que estiver no ar.

Parte disso pode acompanhar as etapas 4 e 5. Não precisa esperar o pagamento.

## 10. Ciclos e assinatura trimestral

Depende de P14–P17, do motor, da interpretação, da conta e do pagamento recorrente.

Objetivo: acompanhamento trimestral.

Entrega:

- Ano pessoal, mês pessoal e os três meses do trimestre
- Pináculo e desafio vigentes
- Relatório trimestral carimbado
- Assinatura trimestral por adaptador, com estado de acesso
- Ligações ao Caderno: intenções, revisão e histórico

Critério de saída: um trimestre encerrado permanece consultável na versão com que foi gerado, e a renovação não reescreve o trimestre anterior.

## Depois do MVP

### Pirâmide Numerológica

Decisão de escopo em [0014](decisions/0014-piramide-pos-mvp.md). Não é etapa deste roteiro.

Objetivo futuro: módulo complementar do Mapa Numerológico Integral, oferecido como aprofundamento a quem já possui o Mapa.

A fase só começa depois do MVP do Mapa, com uma decisão própria. Essa decisão escolhe o lugar do módulo e escreve as regras da pirâmide fora da especificação pitagórica.

Até lá, não há cálculo, texto, PDF, preço nem código da pirâmide.

## Fora do roteiro até decisão explícita

- Astrologia
- Aplicativo nativo
- Microsserviços
- Compartilhamento público do caderno
- Leitura automática de registros pelo assistente
