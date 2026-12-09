# Arquitetura

Numerologia é um monólito modular. Um único aplicativo e um único banco, com o código separado por domínio. Não há microsserviços.

## Ambiente desta base

Verificado em 6 de dezembro de 2026, na pasta `mioproposito`:

| Ferramenta | Situação |
| --- | --- |
| Node.js | 24.14.0, em `C:\Program Files\nodejs` |
| npm | 11.11.0 |
| Git | 2.40.0. O repositório local estava vazio, na branch `master`, sem commits e sem remoto |
| Docker | Presente. O banco ainda não foi iniciado |
| psql | Ausente na máquina. O servidor local, quando subir, vem da imagem Docker |
| pnpm e yarn | Presentes, não usados |

A pasta não tinha projeto anterior. Nenhum arquivo prévio foi sobrescrito.

## Stack

| Peça | Versão instalada | Por que está aqui |
| --- | --- | --- |
| Next.js | 16.5.0 | Aplicação web e roteamento. App Router, diretório `src` |
| React e React DOM | 19.3.1 | Interface exigida pelo Next.js |
| TypeScript | 5.9.3 | Tipagem da base |
| Tailwind CSS | 4.3.3 | Estilo da interface, pelo caminho oficial do template Next.js 16 |
| `@tailwindcss/turbopack` | 4.3.3 | Integra o Tailwind 4 ao bundler padrão do Next.js |
| ESLint e `eslint-config-next` | ESLint 10, config 16.5.0 | Lint recomendado pelo próprio Next.js |
| `@types/node`, `@types/react`, `@types/react-dom` | faixas do template | Tipos do TypeScript |

Node.js 24 executa os testes TypeScript com o removedor de tipos nativo. Por isso o projeto não adiciona Vitest nem Jest.

Cache Components e React Compiler ficaram desligados. O produto terá dados pessoais, e o cache de interface ainda não foi desenhado.

## Dependências de propósito ausentes

Não foram instaladas, de propósito:

- ORM de PostgreSQL (o acesso usa `pg` com SQL versionado)
- Provedor de pagamento
- Cliente de IA
- Biblioteca de internacionalização
- Supabase ou outro backend hospedado

Cada uma entra só quando a etapa correspondente precisar dela, com a justificativa registrada.

## Estrutura

```text
src/
  app/                         interface Next.js, fina
  domains/
    numerology/
      engine/                  API pública bloqueada; cálculo interno não exportado
      interpretation/          textos, separados do cálculo
      reports/                 carimbo de versão do relatório
    integration-notebook/      Caderno privado
    users/                     posse de dados pessoais
    billing/                   produtos e porta de pagamento
    subscriptions/             forma da assinatura trimestral
    internationalization/      pt, es, en
docs/
  decisions/                   decisões arquiteturais
docker-compose.yml             PostgreSQL exclusivo deste repositório
```

O código-fonte está em inglês. A documentação de produto está em português. Os textos de interface existem nos três idiomas.

## Regras de dependência

- `src/app` pode importar a API pública de um domínio.
- Um domínio não importa `src/app`.
- Código de produção de um domínio não importa outro domínio.
- `numerology/interpretation` não calcula números.
- `numerology/engine` não escolhe texto e não gera PDF.
- O Caderno não chama assistente.
- `billing` não fala com um provedor real. A lista `paymentProviders` começa vazia.
- Testes podem importar a API pública de outro domínio para travar um contrato. O único caso atual é a ligação entre Ciclos e o produto recorrente.

Dentro de um domínio, os arquivos de produção usam import sem extensão, como o Next.js espera. Os testes importam com extensão `.ts`, porque o executor nativo do Node resolve assim. `allowImportingTsExtensions` está ligado e `noEmit` permanece ligado.

## Motor, interpretação e relatório

`assertMethodologyApproved()` lança `MethodologyNotApprovedError` enquanto a metodologia estiver pendente. Não existe função de cálculo exportada. A decisão [0031](decisions/0031-implementacao-interna-do-motor.md) autoriza o código em `engine/internal` para os sete indicadores do MVP. Esse código não é importado pela aplicação, e `METHODOLOGY_STATUS` continua `pending`.

`findInterpretation()` devolve `null`. O catálogo está vazio.

`createReportVersionStamp()` exige identificador da metodologia, versão da metodologia e versão do cálculo. Não gera arquivo. Quem for gerar um relatório no futuro precisa passar pelo portão do motor antes de gravar o carimbo. O formato das versões é a pendência P20.

## Internacionalização

Os catálogos moram em `internationalization`. O idioma padrão da interface é `pt`. Ainda não há rota por idioma nem biblioteca externa. Trocar para uma biblioteca fica pendente até o catálogo manual deixar de ser suficiente.

## Pagamentos e assinatura

O Mapa é compra única (`integral-map`). Ciclos é recorrente e trimestral (`cycles`). Não há preço. Nenhum adaptador de pagamento foi registrado. A assinatura não cria cobrança, renovação nem acesso.

## Astrologia no futuro

Uma metodologia nova entra como outro domínio, irmão de `numerology`, com motor e textos próprios. Relatórios continuam carimbando `methodologyId`. O domínio numerológico não importa o domínio astrológico, nem o contrário. A pasta de astrologia não foi criada.

## Pirâmide Numerológica

Camada complementar do Mapa Numerológico Integral, somente depois do MVP. Decisão em [0014](decisions/0014-piramide-pos-mvp.md).

Não há pasta, cálculo nem produto comercial. `numerology/engine` permanece o motor pitagórico. As regras da pirâmide não entram em [METHODOLOGY_SPEC.md](METHODOLOGY_SPEC.md). Quem já possui o Mapa é o público previsto desse aprofundamento. Preço e lugar do módulo ficam para a fase pós-MVP.

## Dados e segurança

O PostgreSQL previsto é exclusivo:

- imagem `postgres:17`
- projeto Compose, banco, usuário e volume nomeados `numerologia`
- porta local `5433`, para não ocupar a porta padrão de outro Postgres da máquina
- senha só de desenvolvimento, definida em `.env`, fora do Git. `.env.example` traz valores fictícios

`turbopack.root` aponta para esta pasta. Assim um `yarn.lock` que exista no diretório do usuário não entra na resolução do Next.js.

A aplicação abre conexão PostgreSQL via `DATABASE_URL` (cliente `pg`, sem ORM). O esquema comercial está em `db/migrations/`. Operação local: [OPS_POSTGRES.md](OPS_POSTGRES.md). Testes unitários usam persistência em memória.

Contas, sessões, análises de demonstração, pedidos e auditoria administrativa são persistidos. O gate metodológico continua fechado: a aplicação não entrega cálculos pessoais reais.

Segredos reais ficam fora do Git. `.env.example` é a única exceção, e só documenta o banco local e as variáveis de auth/comércio.

O Caderno nasce privado, com autora `user`. `assertUserAuthored()` rejeita qualquer outro autor, inclusive um assistente.

## Testes

`npm test` usa `node --test`. O pacote não declara `"type": "module"` porque o template do Next.js não usa esse campo; o script de teste apenas silencia o aviso correspondente do Node. Os testes cobrem invariantes já decididas: motor bloqueado, catálogo vazio, carimbo de versão, privacidade do caderno, moedas, ausência de provedor e ligação do produto trimestral.

Os testes do motor interno cobrem os casos documentados dos sete indicadores. A aplicação continua sem receber número.

## Comandos

```bash
npm install
npm test
npm run typecheck
npm run lint
npm run dev
docker compose up -d
```

## Decisões pendentes

- Provedor de pagamento por moeda (hoje o pagamento é externo + confirmação manual)
- Rotas de idioma
- Biblioteca de i18n, se for necessária
- Hospedagem
- Retenção e exclusão de dados pessoais
- Provedor de IA e o contrato do texto enviado pela pessoa
- Todas as pendências de [METHODOLOGY_SPEC.md](METHODOLOGY_SPEC.md)
