-- Brahmaputra Capital unsigned intake tables (Turso / libSQL, SQLite dialect)

CREATE TABLE IF NOT EXISTS msme_applications (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  ref_id TEXT NOT NULL UNIQUE,
  funding_type TEXT NOT NULL,
  ticket_band TEXT NOT NULL,
  urgency TEXT NOT NULL,
  entity_type TEXT NOT NULL,
  sector TEXT NOT NULL,
  vintage TEXT NOT NULL,
  annual_turnover TEXT NOT NULL,
  profitability TEXT NOT NULL,
  existing_debt TEXT NOT NULL,
  collateral TEXT NOT NULL,
  gst_udyam_registered INTEGER NOT NULL DEFAULT 0,
  company_name TEXT NOT NULL,
  city_state TEXT NOT NULL,
  use_of_funds TEXT NOT NULL,
  deck_url TEXT,
  contact_name TEXT NOT NULL,
  designation TEXT NOT NULL,
  phone_whatsapp TEXT NOT NULL,
  email TEXT NOT NULL,
  tier_score TEXT NOT NULL,
  created_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_msme_applications_ref_id ON msme_applications (ref_id);
CREATE INDEX IF NOT EXISTS idx_msme_applications_tier_score ON msme_applications (tier_score);
CREATE INDEX IF NOT EXISTS idx_msme_applications_created_at ON msme_applications (created_at);
CREATE INDEX IF NOT EXISTS idx_msme_applications_email ON msme_applications (email);

CREATE TABLE IF NOT EXISTS investor_eois (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  ref_id TEXT NOT NULL UNIQUE,
  investor_category TEXT NOT NULL,
  asset_interests TEXT NOT NULL,
  allocation_band TEXT NOT NULL,
  horizon TEXT NOT NULL,
  preferred_channel TEXT NOT NULL,
  full_name TEXT NOT NULL,
  organization TEXT,
  phone_whatsapp TEXT NOT NULL,
  email TEXT NOT NULL,
  city TEXT NOT NULL,
  mandate_notes TEXT,
  compliance_accepted INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_investor_eois_ref_id ON investor_eois (ref_id);
CREATE INDEX IF NOT EXISTS idx_investor_eois_created_at ON investor_eois (created_at);
CREATE INDEX IF NOT EXISTS idx_investor_eois_email ON investor_eois (email);
