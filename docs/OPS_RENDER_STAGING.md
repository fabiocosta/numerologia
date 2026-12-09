# Staging gratuito no Render

Ambiente de **demonstração e validação**, não produção comercial.

- Idioma da interface: espanhol
- Mercado: Paraguai / PYG
- Pagamento: externo (WhatsApp) + confirmação manual
- Persistência: PostgreSQL (`DATABASE_URL`)
- Gate metodológico: permanece fechado

Não use dados pessoais reais, pagamentos reais nem credenciais de produção neste ambiente.

## Pré-requisito Git / GitHub (bloqueante)

O Render Free só faz deploy a partir de um repositório Git conectado (tipicamente GitHub).

Antes de abrir o painel do Render, confirme no computador:

1. Todo o código necessário (incluindo `db/`, `scripts/`, `src/lib/`, `src/app/api/health`, `package.json` com `start` em `0.0.0.0`) está **commitado**.
2. Existe um **remoto** (ex.: `origin` no GitHub).
3. A branch escolhida no Render está **pushed** nesse remoto.
4. `.env` e segredos **não** entram no commit (`.gitignore` já ignora `.env*`, exceto `.env.example`).

Enquanto o trabalho estiver só local e sem remoto, o Web Service não tem o que construir.

---

## Limitações do plano Free (obrigatório ler)

| Recurso | Limitação |
| --- | --- |
| Web Service Free | Suspende após ~15 min sem tráfego; cold start ~1 min |
| Filesystem | Efêmero (redeploy, restart e sleep apagam arquivos locais) |
| Shell / SSH / one-off jobs / pre-deploy | **Indisponíveis** no Free |
| Postgres Free | 1 GB; **um** por workspace; **expira 30 dias** após criação |
| Após expiração do banco | ~14 dias de graça para upgrade; depois os dados são apagados |
| Persistência comercial | Só PostgreSQL — nunca JSON/memória/disco local |

Não implementar “keep-alive” artificial para evitar a suspensão.

### Datas do banco (preencher ao criar)

| Campo | Valor |
| --- | --- |
| Data de criação do Postgres Free | _AAAA-MM-DD_ |
| Data de expiração (+30 dias) | _AAAA-MM-DD_ |
| Fim da graça (+14 dias após expiração) | _AAAA-MM-DD_ |
| URL pública do Web Service | `https://____.onrender.com` |

Como verificar a expiração: no Dashboard do Postgres → Info / plan details; complete a tabela acima no dia da criação. Coloque um lembrete no calendário para o dia 25–28.

Antes da expiração, se precisar preservar dados **fictícios** de teste (backup):

```powershell
# External Database URL do painel (com SSL). Não grave a URL em arquivo versionado.
$env:DATABASE_URL="postgresql://...EXTERNAL...sslmode=require"
pg_dump $env:DATABASE_URL -f "staging-backup-YYYYMMDD.sql"
```

Guarde o `.sql` fora do repositório. Depois da expiração sem upgrade, o dump é a única cópia.

---

## Runtime e comandos (confirmados no `package.json`)

| Uso | Comando |
| --- | --- |
| Build | `npm run build` → `next build` |
| Start | `npm start` → `next start --hostname 0.0.0.0` |
| Migrations | `npm run db:migrate` |
| Admin | `npm run db:create-admin` |

No Dashboard do Render:

- **Build Command:** `npm install && npm run build`
- **Start Command:** `npm start`
- **Health Check Path:** `/api/health`

Runtime: **Node** (nativo). Versão: `.node-version` → `24.14.0` (`engines`: `>=20.18.0 <25`). O Render injeta `PORT`; o Next.js respeita.

---

## Variáveis de ambiente (somente nomes usados no código/scripts)

### Obrigatórias no Web Service (Render)

| Variável | Notas |
| --- | --- |
| `DATABASE_URL` | Preferir **Internal Database URL** do Postgres Free |
| `DATABASE_SSL` | `require` (ou URL já com `sslmode=require`; no Render também basta `RENDER=true`) |
| `AUTH_SECRET` | ≥ 32 caracteres aleatórios em produção |

`NODE_ENV=production` é definido pelo Render; não é necessário inventar outro valor. `RENDER=true` também é injetado pelo Render.

### Bootstrap admin — temporário no computador (recomendado)

| Variável | Notas |
| --- | --- |
| `ADMIN_EMAIL` | E-mail fictício; usado por `db:create-admin` |
| `ADMIN_PASSWORD` | Só no comando local; **não** deixar permanente no Render |
| `ADMIN_NAME` | Opcional no script `db:create-admin` (default `Administrador`) |

Se `ADMIN_EMAIL` / `ADMIN_PASSWORD` estiverem no Environment do Web Service, a app pode promover/criar admin em runtime (`ensureBootstrapAdmin`). Use só no primeiro boot e **remova `ADMIN_PASSWORD`** depois.

### Comerciais opcionais no Render (`src/domains/commerce/config.ts`)

| Variável | Default se ausente |
| --- | --- |
| `INTEGRAL_MAP_PRICE_PYG` | `250000` |
| `WHATSAPP_CONTACT` | vazio (link WhatsApp desabilitado) |
| `PAYMENT_RECIPIENT` | texto placeholder em espanhol |
| `PAYMENT_INSTRUCTIONS` | texto placeholder em espanhol |

### Só local / testes (não configurar no Render)

| Variável | Uso |
| --- | --- |
| `POSTGRES_USER` / `POSTGRES_PASSWORD` / `POSTGRES_DB` | Docker Compose local |
| `PERSISTENCE_MODE=memory` | Testes automatizados |
| `DATABASE_SSL=disable` | Forçar sem TLS (Docker local) |

Gerar `AUTH_SECRET`:

```bash
node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
```

---

## Procedimento sequencial de publicação manual (Free)

Nenhum destes passos cria recursos automaticamente. Execute na ordem.

### 1. Preparar o repositório GitHub

1. Confirme que `.env` não será commitado.
2. Faça commit do código de staging (incluindo `db/`, `scripts/`, `src/`, docs de ops).
3. Crie o repositório no GitHub (privado recomendado) e configure `git remote add origin ...`.
4. Faça `git push -u origin master` (ou a branch que o Render usará).

### 2. Criar PostgreSQL gratuito no Render

1. Dashboard → **New → Postgres**.
2. Plano: **Free**.
3. Preencha a tabela de datas (+30 / +14) neste documento.
4. Abra a página do banco → seção de conexão / Info.

### 3. Obter Internal e External Database URLs

Na página do Postgres Free:

| URL | Onde usar |
| --- | --- |
| **Internal Database URL** | Variável `DATABASE_URL` do **Web Service** (rede interna, mais rápida) |
| **External Database URL** | Somente no **seu PC**, para `db:migrate` e `db:create-admin` |

Ambas exigem TLS. Prefira URLs que já incluam `sslmode=require`, e configure também `DATABASE_SSL=require`.

### 4. Criar Web Service gratuito e conectar o repositório

1. Dashboard → **New → Web Service**.
2. **Connect GitHub** → autorize e escolha o repositório + branch.
3. Runtime: **Node**.
4. Plano: **Free**.

### 5. Configurar Build e Start Commands

| Campo | Valor |
| --- | --- |
| Build Command | `npm install && npm run build` |
| Start Command | `npm start` |
| Health Check Path | `/api/health` |

### 6. Configurar variáveis de ambiente

No Web Service → Environment:

| Variável | Valor |
| --- | --- |
| `DATABASE_URL` | **Internal** Database URL (ou “Add from Database”) |
| `DATABASE_SSL` | `require` |
| `AUTH_SECRET` | string ≥ 32 caracteres gerada no PC |
| Opcionais comerciais | se desejar (preço, WhatsApp, textos de pagamento) |

Não coloque `ADMIN_PASSWORD` permanente aqui. `NODE_ENV` e `RENDER` vêm do Render.

Salve e aguarde o primeiro deploy (Events / Logs).

### 7. Executar migrations pelo computador

Com Node e dependências instaladas (`npm install`) na pasta do projeto:

```powershell
# Temporário nesta sessão do PowerShell — External URL
$env:DATABASE_URL="postgresql://...EXTERNAL...sslmode=require"
$env:DATABASE_SSL="require"
npm run db:migrate
```

Esperado: `applied 001_commerce_schema.sql` ou `skip ...`.

As migrations ficam em `db/migrations/`, registradas em `schema_migrations` (idempotentes por arquivo). Não rode dois migrates concorrentes no mesmo banco. Não rode migrate a cada `npm start`.

Remover variáveis temporárias da sessão:

```powershell
Remove-Item Env:DATABASE_URL
Remove-Item Env:DATABASE_SSL
```

### 8. Criar administrador de staging

Ainda no PC, com a External URL:

```powershell
$env:DATABASE_URL="postgresql://...EXTERNAL...sslmode=require"
$env:DATABASE_SSL="require"
$env:ADMIN_EMAIL="admin.staging@example.com"
$env:ADMIN_PASSWORD="senha-forte-ficticia-min-8"
npm run db:create-admin
```

Opcional: `$env:ADMIN_NAME="Administrador Staging"`.

Remover variáveis temporárias:

```powershell
Remove-Item Env:DATABASE_URL
Remove-Item Env:DATABASE_SSL
Remove-Item Env:ADMIN_EMAIL
Remove-Item Env:ADMIN_PASSWORD
Remove-Item Env:ADMIN_NAME -ErrorAction SilentlyContinue
```

Faça login em `/cuenta/iniciar-sesion`. Se tiver colocado `ADMIN_PASSWORD` no Environment do Render, remova-o no Dashboard agora.

### 9. Verificar `/api/health`

1. Abra `https://<servico>.onrender.com/api/health`.
2. Espere `{"status":"ok","database":"up",...}`.
3. Se o serviço estava dormindo, aceite ~1 minuto de cold start.

**Logs:** Dashboard → Web Service → **Logs** (e **Events** para build/deploy). Não cole segredos nos tickets/chats.

### 10. Executar testes funcionais

Use o checklist da seção seguinte, somente com dados fictícios.

---

## Checklist pós-publicação

Marcar após o deploy estar “Live”:

### Disponibilidade e idioma

- [ ] Página inicial acessível (`/`)
- [ ] Navegação em espanhol funciona
- [ ] Logs do Web Service sem exposição de senhas, `AUTH_SECRET` ou `DATABASE_URL`
- [ ] Health check: `/api/health` responde `status: ok` e `database: up`

### Conta

- [ ] Cadastro de conta de teste
- [ ] Login
- [ ] Logout

### Produto demonstrativo

- [ ] Geração da amostra gratuita (`/map/sample`)
- [ ] Criação de pedido demonstrativo (fluxo comprar → pagamento)
- [ ] Acesso administrativo (`/admin/pedidos`) **somente** com usuário admin
- [ ] Usuário comum **não** acessa o painel admin
- [ ] Confirmação de pedido fictício pelo admin
- [ ] Geração e download do PDF demonstrativo (pedido `PAID`)
- [ ] PDF **bloqueado** sem autenticação
- [ ] PDF **bloqueado** para outro cliente (não dono)
- [ ] Bloqueio de acesso a pedidos de outros usuários (conta B não vê pedidos da conta A)

### Persistência

- [ ] Após reinício/redeploy (ou sleep + cold start), usuários/pedidos ainda existem no PostgreSQL
- [ ] Nada crítico depende de arquivo local no Web Service

### Datas / expiração

- [ ] Datas de criação e expiração do Postgres Free preenchidas na tabela deste documento
- [ ] Backup `pg_dump` agendado antes do dia 30, se for preciso guardar dados fictícios

---

## O que este staging **não** é

- Não é produção paga
- Não libera cálculos pessoais reais
- Não altera P20 / `METHODOLOGY_STATUS` / ADRs
- Não processa pagamento automático
- Não substitui domínio `.com` definitivo
- Não sobrevive à expiração do Postgres Free sem upgrade ou dump

---

## Relação com a operação local

Banco local (Docker): [OPS_POSTGRES.md](OPS_POSTGRES.md).

Staging Render usa o mesmo esquema em `db/migrations/` e os mesmos scripts `db:migrate` / `db:create-admin`.
