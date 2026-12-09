-- Numerologia MVP commerce schema
-- Reproducible migration. Safe to run once per database.

CREATE TABLE IF NOT EXISTS schema_migrations (
  id TEXT PRIMARY KEY,
  applied_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS users (
  id TEXT PRIMARY KEY,
  email TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  password_hash TEXT NOT NULL,
  role TEXT NOT NULL CHECK (role IN ('customer', 'admin')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS sessions (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  expires_at TIMESTAMPTZ NOT NULL
);

CREATE INDEX IF NOT EXISTS sessions_user_id_idx ON sessions(user_id);
CREATE INDEX IF NOT EXISTS sessions_expires_at_idx ON sessions(expires_at);

CREATE TABLE IF NOT EXISTS analyses (
  id TEXT PRIMARY KEY,
  owner_user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  full_birth_name TEXT NOT NULL,
  birth_date TEXT NOT NULL,
  y_roles JSONB NOT NULL DEFAULT '{}'::jsonb,
  kind TEXT NOT NULL CHECK (kind = 'demonstration'),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS analyses_owner_user_id_idx ON analyses(owner_user_id);

CREATE TABLE IF NOT EXISTS orders (
  id TEXT PRIMARY KEY,
  public_number TEXT NOT NULL UNIQUE,
  owner_user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  analysis_id TEXT NOT NULL REFERENCES analyses(id) ON DELETE RESTRICT,
  product_code TEXT NOT NULL CHECK (product_code = 'integral-map'),
  amount_pyg INTEGER NOT NULL CHECK (amount_pyg > 0),
  currency TEXT NOT NULL CHECK (currency = 'PYG'),
  status TEXT NOT NULL CHECK (
    status IN ('PENDING_PAYMENT', 'PAID', 'PAYMENT_REJECTED', 'CANCELLED')
  ),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  paid_at TIMESTAMPTZ NULL,
  decided_by_admin_id TEXT NULL REFERENCES users(id) ON DELETE SET NULL,
  decision_note TEXT NULL
);

CREATE INDEX IF NOT EXISTS orders_owner_user_id_idx ON orders(owner_user_id);
CREATE INDEX IF NOT EXISTS orders_status_idx ON orders(status);

-- One open purchase per analysis for a given user.
CREATE UNIQUE INDEX IF NOT EXISTS orders_one_pending_per_analysis_idx
  ON orders(owner_user_id, analysis_id)
  WHERE status = 'PENDING_PAYMENT';

CREATE TABLE IF NOT EXISTS admin_audits (
  id TEXT PRIMARY KEY,
  order_id TEXT NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  admin_user_id TEXT NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
  action TEXT NOT NULL CHECK (
    action IN ('confirm_payment', 'reject_payment', 'cancel_order')
  ),
  previous_status TEXT NOT NULL,
  next_status TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  note TEXT NULL
);

CREATE INDEX IF NOT EXISTS admin_audits_order_id_idx ON admin_audits(order_id);

CREATE TABLE IF NOT EXISTS login_attempts (
  key TEXT PRIMARY KEY,
  fail_count INTEGER NOT NULL DEFAULT 0,
  window_started_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  locked_until TIMESTAMPTZ NULL
);
