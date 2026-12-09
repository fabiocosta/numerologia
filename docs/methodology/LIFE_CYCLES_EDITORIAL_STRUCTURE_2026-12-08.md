# Estrutura editorial proposta — Ciclos de Vida

Data: 2026-12-08.

Status: **proposta de organização**. Não é ADR. Não redige os verbetes. Não altera a ADR 0021 nem a ADR 0029. Não muda a contagem de onze chaves.

O usuário aprovou, nesta tarefa, a organização: uma chave de catálogo por número, com interpretação específica de cada posição em que a fonte publica esse número. Este arquivo registra essa organização e a matriz lida nas três páginas. A aprovação humana dos verbetes continua em aberto. A formalização metodológica, se um dia for necessária, também continua em aberto.

## 1. Páginas lidas por inteiro

Primárias. Hans Decoz. Lidas em 08/12/2026.

- Primeiro ciclo, *Your Formative Years*: https://www.worldnumerology.com/numerology-period-cycles/meaning-of-first-period-cycle/
- Segundo ciclo, *Your Productive Years*: https://www.worldnumerology.com/numerology-period-cycles/meaning-of-second-period-cycle/
- Terceiro ciclo, *Your Later Years*: https://www.worldnumerology.com/numerology-period-cycles/meaning-of-third-period-cycle/

A página geral https://www.worldnumerology.com/numerology-period-cycles/ explica os três capítulos e o quadro de duração. A duração do produto continua a tabela da ADR 0021. As idades narradas nas três páginas, como «os primeiros trinta anos» ou «cerca de 30 a 60», não entram como regra.

Não há seção 33. Não há 22 no primeiro ciclo. Isso combina com a ADR 0021.

## 2. Chaves e blocos

Onze chaves: 1 a 9, 11 e 22.

Blocos posicionais com texto na fonte:

| Número | Primeiro | Segundo | Terceiro | Blocos |
| --- | --- | --- | --- | --- |
| 1 a 9 | sim | sim | sim | 27 |
| 11 | sim | sim | sim | 3 |
| 22 | não | sim | sim | 2 |
| Total | 10 | 11 | 11 | 32 |

A chave continua `ciclo-de-vida` / número / `pt`. O bloco é parte interna da chave. Não são 32 chaves. O inventário não ganha linha de 22 no primeiro ciclo nem linha de 33.

## 3. O que se repete e o que muda

Tema compartilhado é o que as três posições, ou as duas existentes, repetem. Específico é o que uma posição acrescenta ou altera. Onde o texto publicado é quase o mesmo, a estrutura guarda o bloco e declara a repetição. Não se inventa diferença.

| Número | Compartilhado | Primeiro | Segundo | Terceiro |
| --- | --- | --- | --- | --- |
| 1 | Independência, coragem, direção | Intensidade formativa e integração do sonho | Autoempoderamento, altos e baixos, liderança no meio da vida | Energia renovada e avanço maior na fase final, mesmo se pedirem pausa |
| 2 | Sensibilidade, gente, arte, tato | Desenvolvimento lento, parceria, ambiente harmonioso | Intuição, diplomacia, fragilidade, precisar de chão | Menos inibição, persuasão, atração de gente mais jovem, artes visuais |
| 3 | Expressão, charme, risco de dispersar | Apoio social cedo, disciplina para não desperdiçar | Mais social, sensação de mente mais jovem, foco prático difícil | Energia que a página compara a juventude, dificuldade de separar ideia viável, artes verbais e de cena |
| 4 | Trabalho, ordem, base prática | Esforço, família, comunidade, cuidado para não esquecer o resto da vida | O mesmo eixo, com gosto pelo trabalho que se ama | Continua ocupado. Casa e dinheiro seguem. Cresce a vida interior e o tema da justiça |
| 5 | Mudança, movimento, palavra, promoção de si | Liberdade e pouca carga de responsabilidade, línguas e terras novas | Liberdade com a lição da responsabilidade, gente e ideias fora do habitual | Inquietação, resposta impulsiva, pouco acontece conforme o plano |
| 6 | Cuidado, compromisso, arte, parceria | Família e dever. A página chama este ciclo de o melhor para casamento. Ruptura se o compromisso não se sustenta | Quase o mesmo texto do primeiro, no recorte dos anos do meio | Cuidado que continua. Arte por ensino ou voluntariado. Estabilidade que a página não limita ao par romântico |
| 7 | Estudo, especialização, vida interior, ensino | Ciência, técnica, filosofia, metafísica, solidão | O mesmo eixo, pedido de imersão até a perícia | Sabedoria e contentamento. A página diz que a fase pode ser difícil porque o intangível é pouco reconhecido |
| 8 | Trabalho, autoridade, dinheiro, uso do poder | Carreira cedo, gestão, liberdade financeira como possibilidade da página | Recompensa ou ruína conforme o modo. Atalho de enriquecimento como perigo | Pouca inclinação a parar. Respeito. Oscilação. Limite da riqueza material |
| 9 | Visão larga, serviço, ideal, algum desapego | Tolerância e obra voltada ao bem comum | O mesmo eixo | Mais paixão, outras culturas, justiça, desenho e obra de escala |
| 11 | Compreensão, mensagem, trabalho sobre si | Expansão e iluminação, com o aviso de não perder o chão. Fama como possibilidade da página | Ensino e partilha. Ganho e notoriedade só para alguns, na frase da página | O texto publicado acompanha o terceiro ciclo 2: intuição, persuasão, gente mais jovem, artes visuais. Não repete o ensaio de iluminação |
| 22 | Instituição ou ensino durável, visão que encontra forma, entrega ao trabalho | Não há seção | Construtor, organizador, visão no auge, contribuição | O parágrafo é praticamente o do segundo ciclo. A diferença de posição é fina na fonte |

O 5 é o caso em que a posição muda o acento de modo claro: o primeiro fala em liberdade de responsabilidade. O segundo fala em aprender a responsabilidade da liberdade. O terceiro fala em impulso.

O 11 no terceiro ciclo e o 22 no segundo e no terceiro são os casos em que a fonte quase não diferencia. A estrutura deve mostrar isso, para o verbete futuro não fabricar uma fase própria.

## 4. Como representar

No inventário, a chave continua uma por número. O estado permanece `not_started` até existir proposta de texto.

No catálogo futuro, cada chave de ciclo teria até três blocos nomeados: primeiro, segundo e terceiro. O 22 teria só o segundo e o terceiro. Um mapa mostraria o bloco da posição que a ADR 0021 seleciona, e poderia mostrar os outros como as outras fases, sem a palavra vigente.

A ADR 0029 organiza por indicador, número e idioma. Não cria chave por posição. Blocos internos não multiplicam o catálogo e não exigem ADR nova para serem estudados. Exigem ADR nova se alguém quiser transformar os 32 blocos em 32 chaves. Esta proposta não faz isso.

O código em `src/` não tem catálogo. Não há ajuste técnico nesta etapa. Quando houver catálogo, o registro do ciclo precisa guardar seções, senão a diferença de posição se perde num texto único.

## 5. O que a redação futura não pode fazer

Não reutilizar o Caminho de Vida do mesmo número. Não trocar a tabela da ADR 0021 pelas idades das páginas. Não prever casamento, divórcio, fama, ruína ou liberdade financeira como fato. Não criar ciclo 33 nem 22 no primeiro período.

A redação 0.1, ainda não aprovada, está em [LIFE_CYCLE_ENTRIES_PROPOSAL.md](LIFE_CYCLE_ENTRIES_PROPOSAL.md). São onze chaves e trinta e dois blocos. Este arquivo de estrutura não virou ADR.
