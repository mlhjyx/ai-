-- AI 出海增长系统 v0.3 database schema draft
-- Contract-first draft, not yet tied to a backend migration framework.

create table tenants (
  id text primary key,
  name text not null,
  status text not null default 'active',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table users (
  id text primary key,
  tenant_id text not null references tenants(id),
  name text not null,
  email text,
  role text not null,
  status text not null default 'active',
  created_at timestamptz not null default now()
);

create table products (
  id text primary key,
  tenant_id text not null references tenants(id),
  name text not null,
  category text,
  description text,
  status text not null default 'draft',
  owner_user_id text references users(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table product_materials (
  id text primary key,
  tenant_id text not null references tenants(id),
  product_id text not null references products(id),
  file_name text not null,
  source_type text not null,
  source_uri text,
  content_hash text,
  parse_status text not null default 'uploaded',
  parsed_payload jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table product_dna_versions (
  id text primary key,
  tenant_id text not null references tenants(id),
  product_id text not null references products(id),
  version integer not null,
  status text not null default 'draft',
  completeness integer not null default 0,
  payload jsonb not null,
  reviewed_by text references users(id),
  reviewed_at timestamptz,
  created_at timestamptz not null default now(),
  unique (product_id, version)
);

create table campaigns (
  id text primary key,
  tenant_id text not null references tenants(id),
  product_id text not null references products(id),
  product_dna_id text references product_dna_versions(id),
  name text not null,
  market text,
  status text not null default 'draft',
  settings jsonb not null default '{}'::jsonb,
  created_by text references users(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table accounts (
  id text primary key,
  tenant_id text not null references tenants(id),
  name text not null,
  website text,
  country text,
  region text,
  industry text,
  account_type text,
  source jsonb not null default '{}'::jsonb,
  data_confidence numeric(4,3),
  temperature text not null default 'cold',
  stage text not null default 'new',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table contacts (
  id text primary key,
  tenant_id text not null references tenants(id),
  account_id text not null references accounts(id),
  name text not null,
  title text,
  role_type text,
  seniority text,
  channels jsonb not null default '[]'::jsonb,
  confidence numeric(4,3),
  status text not null default 'needs_review',
  created_at timestamptz not null default now()
);

create table evidence_items (
  id text primary key,
  tenant_id text not null references tenants(id),
  entity_type text not null,
  entity_id text not null,
  source_type text not null,
  source_title text,
  source_uri text,
  claim text not null,
  confidence numeric(4,3),
  review_status text not null default 'pending',
  created_at timestamptz not null default now()
);

create table signals (
  id text primary key,
  tenant_id text not null references tenants(id),
  account_id text not null references accounts(id),
  contact_id text references contacts(id),
  signal_type text not null,
  description text not null,
  occurred_at timestamptz,
  relevance_score numeric(4,3),
  confidence numeric(4,3),
  evidence_ids text[] not null default '{}',
  created_at timestamptz not null default now()
);

create table match_scores (
  id text primary key,
  tenant_id text not null references tenants(id),
  campaign_id text not null references campaigns(id),
  product_dna_id text not null references product_dna_versions(id),
  account_id text not null references accounts(id),
  score integer not null,
  reasons jsonb not null default '[]'::jsonb,
  unknowns jsonb not null default '[]'::jsonb,
  risk_flags text[] not null default '{}',
  created_at timestamptz not null default now(),
  unique (campaign_id, account_id)
);

create table acquisition_routes (
  id text primary key,
  tenant_id text not null references tenants(id),
  campaign_id text not null references campaigns(id),
  account_id text not null references accounts(id),
  route_type text not null,
  score integer not null,
  first_action jsonb not null,
  steps jsonb not null default '[]'::jsonb,
  required_materials jsonb not null default '[]'::jsonb,
  reasons jsonb not null default '[]'::jsonb,
  alternative_routes jsonb not null default '[]'::jsonb,
  risk_flags text[] not null default '{}',
  handoff_condition text,
  status text not null default 'recommended',
  created_at timestamptz not null default now()
);

create table actions (
  id text primary key,
  tenant_id text not null references tenants(id),
  campaign_id text references campaigns(id),
  route_id text references acquisition_routes(id),
  account_id text references accounts(id),
  contact_id text references contacts(id),
  title text not null,
  action_type text not null,
  owner_role text,
  owner_user_id text references users(id),
  priority text not null default 'P2',
  status text not null default 'draft',
  due_at timestamptz,
  input_context jsonb not null default '{}'::jsonb,
  output_material jsonb,
  result jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table conversations (
  id text primary key,
  tenant_id text not null references tenants(id),
  account_id text not null references accounts(id),
  contact_id text references contacts(id),
  channel text not null,
  status text not null default 'open',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table replies (
  id text primary key,
  tenant_id text not null references tenants(id),
  conversation_id text references conversations(id),
  account_id text not null references accounts(id),
  contact_id text references contacts(id),
  received_at timestamptz not null default now(),
  intent text not null,
  summary text not null,
  suggested_next_action jsonb,
  review_status text not null default 'pending',
  created_at timestamptz not null default now()
);

create table opportunities (
  id text primary key,
  tenant_id text not null references tenants(id),
  campaign_id text references campaigns(id),
  account_id text not null references accounts(id),
  contact_id text references contacts(id),
  stage text not null default 'ready_for_handoff',
  value_estimate numeric(14,2),
  handoff_pack jsonb not null default '{}'::jsonb,
  owner_user_id text references users(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table review_metrics (
  id text primary key,
  tenant_id text not null references tenants(id),
  campaign_id text references campaigns(id),
  metric_date date not null,
  metric_key text not null,
  metric_value numeric(14,4) not null,
  dimensions jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create table audit_logs (
  id text primary key,
  tenant_id text not null references tenants(id),
  actor_user_id text references users(id),
  entity_type text not null,
  entity_id text not null,
  action text not null,
  payload jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create index idx_product_materials_product on product_materials(product_id);
create index idx_product_dna_product on product_dna_versions(product_id);
create index idx_campaigns_tenant_status on campaigns(tenant_id, status);
create index idx_accounts_tenant_temp on accounts(tenant_id, temperature);
create index idx_contacts_account on contacts(account_id);
create index idx_signals_account on signals(account_id);
create index idx_match_scores_campaign on match_scores(campaign_id, score desc);
create index idx_routes_campaign_account on acquisition_routes(campaign_id, account_id);
create index idx_actions_status_due on actions(tenant_id, status, due_at);
create index idx_replies_account on replies(account_id, received_at desc);
create index idx_opportunities_stage on opportunities(tenant_id, stage);
create index idx_review_metrics_campaign_date on review_metrics(campaign_id, metric_date);

