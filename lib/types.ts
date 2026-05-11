export interface Project {
  id: string
  user_id: string
  name: string
  industry: string | null
  description: string | null
  tech_stack: string | null
  timeline_days: number | null
  result_summary: string | null
  has_case_study: boolean
  case_study_html: string | null
  client_quote: string | null
  created_at: string
  updated_at: string
}

export interface Testimonial {
  id: string
  user_id: string
  project_id: string | null
  client_name: string
  client_title: string | null
  quote: string
  platform: string | null
  created_at: string
}

export interface Prospect {
  id: string
  user_id: string
  company_name: string
  contact_name: string | null
  channel: string | null
  status: string
  project_value_usd: number | null
  industry: string | null
  notes: string | null
  next_action: string | null
  next_action_date: string | null
  created_at: string
  updated_at: string
}

export interface OfferConfig {
  id: string
  user_id: string
  dream_outcome: string | null
  perceived_likelihood: string | null
  time_to_result: string | null
  effort_and_sacrifice: string | null
  bonuses: { name: string; value_usd: number; description: string }[]
  guarantee: string | null
  dream_buyer_persona: string | null
  godfather_offer_hook: string | null
  tier1_name: string
  tier1_price_usd: number | null
  tier1_deliverables: string[]
  tier2_name: string
  tier2_price_usd: number | null
  tier2_deliverables: string[]
  tier3_name: string
  tier3_price_usd: number | null
  tier3_deliverables: string[]
  positioning_statement: string | null
  target_niche: string | null
  updated_at: string
}

export interface OutreachLog {
  id: string
  user_id: string
  log_date: string
  channel: string
  count: number
  notes: string | null
}

export interface CheckinNote {
  id: string
  user_id: string
  note_date: string
  note: string | null
}

export interface TaskCompletion {
  id: string
  user_id: string
  week_index: number
  day_index: number
  task_index: number
  completed_at: string
}
