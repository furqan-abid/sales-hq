import { createClient } from '@/lib/supabase/server'
import { daysSince } from '@/lib/pkt'
import { PLAN_WEEKS } from '@/lib/plan-data'
import RoadmapClient from './RoadmapClient'

export default async function RoadmapPage() {
  const supabase = await createClient()
  const { data: { session } } = await supabase.auth.getSession()
  if (!session) return null

  const planStart = process.env.PLAN_START_DATE ?? '2025-05-01'
  const totalDays = daysSince(planStart)
  const currentWeekIndex = Math.min(11, Math.max(0, Math.floor(totalDays / 7)))

  const { data: completions } = await supabase
    .from('task_completions')
    .select('week_index, day_index, task_index')
    .eq('user_id', session.user.id)

  return (
    <RoadmapClient
      planWeeks={PLAN_WEEKS}
      completions={completions ?? []}
      currentWeekIndex={currentWeekIndex}
    />
  )
}
