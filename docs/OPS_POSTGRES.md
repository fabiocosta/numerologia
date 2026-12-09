# Operação local — PostgreSQL

Persistência comercial do MVP. O alvo é PostgreSQL (ADR 0003). A persistência em JSON foi removida.

Staging gratuito no Render: [OPS_RENDER_STAGING.md](OPS_RENDER_STAGING.md).

## Variáveis de ambiente

Copie `.env.example` para `.env` e ajuste:

| Variável | Uso |
| --- | --- |
| `POSTGRES_USER` | Usuário do container Compose |
| `POSTGRES_PASSWORD` | Senha do container |
| `POSTGRES_DB` | Nome do banco |
| `DATABASE_URL` | URL completa usada pela aplicação e pelos scripts |
| `AUTH_SECRET` | Segredo JWT das sessões (≥ 32 caracteres em produção) |
| `ADMIN_EMAIL` / `ADMIN_PASSWORD` | Bootstrap do administrador |
| `INTEGRAL_MAP_PRICE_PYG` | Preço do mapa em guaranis |
| `WHATSAPP_CONTACT` | Número para envio de comprovantes |
| `PAYMENT_RECIPIENT` / `PAYMENT_INSTRUCTIONS` | Texto da página de pagamento |

Não versione o arquivo `.env`.

## Subir o banco

```bash
docker compose up -d postgres
```

Porta publicada no host: `5433`.

## Migrations

```bash
npm run db:migrate
```

O script aplica `db/migrations/*.sql` em ordem e registra cada arquivo em `schema_migrations`.

## Criar administrador

```bash
npm run db:create-admin
```

Usa `ADMIN_EMAIL` e `ADMIN_PASSWORD` do `.env`.

## Aplicação

```bash
npm run dev
```

A aplicação exige `DATABASE_URL` em execução normal. Testes automatizados usam persistência em memória (`useMemoryPersistence()`), sem Postgres.

## Backup e restauração básicos

Backup:

```bash
docker compose exec -T postgres pg_dump -U numerologia numerologia > backup.sql
```

Restauração:

```bash
docker compose exec -T postgres psql -U numerologia numerologia < backup.sql
```

Ajuste usuário/banco conforme o `.env`.

## Observações

- Pedidos, usuários, análises, sessões e auditoria ficam no Postgres.
- Há índice único parcial: no máximo um pedido `PENDING_PAYMENT` por usuário + análise.
- Confirmação de pagamento e auditoria rodam na mesma transação.
- Alterações de estado de pedidos usam Server Actions autenticadas (proteção CSRF nativa do Next.js via Origin).
- Em produção, `AUTH_SECRET` é obrigatório e deve ter pelo menos 32 caracteres; cookies de sessão usam `secure`.
