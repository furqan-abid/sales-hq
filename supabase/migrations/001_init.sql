-- 001_init.sql — Sales HQ full schema

-- task_completions
CREATE TABLE task_completions (
  id            uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id       uuid NOT NULL REFERENCES auth.users,
  week_index    smallint NOT NULL,
  day_index     smallint NOT NULL,
  task_index    smallint NOT NULL,
  completed_at  timestamptz DEFAULT now(),
  UNIQUE (user_id, week_index, day_index, task_index)
);
ALTER TABLE task_completions ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can only access their own data" ON task_completions
  FOR ALL USING (user_id = auth.uid()) WITH CHECK (user_id = auth.uid());

-- projects
CREATE TABLE projects (
  id               uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id          uuid NOT NULL REFERENCES auth.users,
  name             text NOT NULL,
  industry         text,
  description      text,
  tech_stack       text,
  timeline_days    integer,
  result_summary   text,
  has_case_study   boolean DEFAULT false,
  case_study_html  text,
  client_quote     text,
  created_at       timestamptz DEFAULT now(),
  updated_at       timestamptz DEFAULT now()
);
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can only access their own data" ON projects
  FOR ALL USING (user_id = auth.uid()) WITH CHECK (user_id = auth.uid());

-- testimonials
CREATE TABLE testimonials (
  id           uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id      uuid NOT NULL REFERENCES auth.users,
  project_id   uuid REFERENCES projects(id) ON DELETE SET NULL,
  client_name  text NOT NULL,
  client_title text,
  quote        text NOT NULL,
  platform     text,
  created_at   timestamptz DEFAULT now()
);
ALTER TABLE testimonials ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can only access their own data" ON testimonials
  FOR ALL USING (user_id = auth.uid()) WITH CHECK (user_id = auth.uid());

-- prospects
CREATE TABLE prospects (
  id                  uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id             uuid NOT NULL REFERENCES auth.users,
  company_name        text NOT NULL,
  contact_name        text,
  channel             text,
  status              text NOT NULL DEFAULT 'new',
  project_value_usd   integer,
  industry            text,
  notes               text,
  next_action         text,
  next_action_date    date,
  created_at          timestamptz DEFAULT now(),
  updated_at          timestamptz DEFAULT now()
);
ALTER TABLE prospects ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can only access their own data" ON prospects
  FOR ALL USING (user_id = auth.uid()) WITH CHECK (user_id = auth.uid());

-- offer_config (one row per user)
CREATE TABLE offer_config (
  id                     uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id                uuid UNIQUE NOT NULL REFERENCES auth.users,
  dream_outcome          text,
  perceived_likelihood   text,
  time_to_result         text,
  effort_and_sacrifice   text,
  bonuses                jsonb DEFAULT '[]',
  guarantee              text,
  dream_buyer_persona    text,
  godfather_offer_hook   text,
  tier1_name             text DEFAULT 'Essential',
  tier1_price_usd        integer,
  tier1_deliverables     jsonb DEFAULT '[]',
  tier2_name             text DEFAULT 'Professional',
  tier2_price_usd        integer,
  tier2_deliverables     jsonb DEFAULT '[]',
  tier3_name             text DEFAULT 'Enterprise',
  tier3_price_usd        integer,
  tier3_deliverables     jsonb DEFAULT '[]',
  positioning_statement  text,
  target_niche           text,
  updated_at             timestamptz DEFAULT now()
);
ALTER TABLE offer_config ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can only access their own data" ON offer_config
  FOR ALL USING (user_id = auth.uid()) WITH CHECK (user_id = auth.uid());

-- outreach_log
CREATE TABLE outreach_log (
  id        uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id   uuid NOT NULL REFERENCES auth.users,
  log_date  date NOT NULL,
  channel   text NOT NULL,
  count     smallint NOT NULL DEFAULT 0,
  notes     text,
  UNIQUE (user_id, log_date, channel)
);
ALTER TABLE outreach_log ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can only access their own data" ON outreach_log
  FOR ALL USING (user_id = auth.uid()) WITH CHECK (user_id = auth.uid());

-- checkin_notes
CREATE TABLE checkin_notes (
  id         uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id    uuid NOT NULL REFERENCES auth.users,
  note_date  date NOT NULL,
  note       text,
  UNIQUE (user_id, note_date)
);
ALTER TABLE checkin_notes ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can only access their own data" ON checkin_notes
  FOR ALL USING (user_id = auth.uid()) WITH CHECK (user_id = auth.uid());
