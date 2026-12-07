# Numerologia

Plataforma de autoconhecimento baseada, nesta primeira etapa, em numerologia pitagórica.

A base técnica está iniciada. Nenhuma fórmula de cálculo foi aprovada, e o motor numerológico permanece bloqueado.

## Documentação

- [Produto](docs/PRODUCT_BRIEF.md)
- [Metodologia](docs/METHODOLOGY_SPEC.md)
- [Arquitetura](docs/ARCHITECTURE.md)
- [Modelo de dados](docs/DATA_MODEL.md)
- [Roteiro](docs/ROADMAP.md)
- [Decisões](docs/decisions/README.md)

## Ambiente verificado

- Node.js 24
- npm 11

## Comandos

```bash
npm install
npm test
npm run typecheck
npm run lint
npm run dev
```

O banco local é exclusivo deste repositório e sobe apenas quando for necessário. Copie `.env.example` para `.env` e substitua os valores fictícios. Esse arquivo não entra no Git. Se o volume do Postgres já existir, a senha precisa ser a da primeira inicialização.

```bash
docker compose up -d
```

A aplicação ainda não se conecta ao PostgreSQL.
