import { createClient } from '@/lib/supabase/server'
import { getPKTDateString, daysSince, formatPKT, getPKTDateStringWithOffset } from '@/lib/pkt'
import { PLAN_WEEKS } from '@/lib/plan-data'
import TodayClient from './TodayClient'

export default async function TodayPage() {
  const supabase = await createClient()
  const { data: { session } } = await supabase.auth.getSession()
  if (!session) return null

  const planStart = process.env.PLAN_START_DATE ?? '2025-05-01'
  const totalDays = daysSince(planStart)
  const weekIndex = Math.min(11, Math.max(0, Math.floor(totalDays / 7)))
  const dayIndex = Math.min(6, Math.max(0, totalDays % 7))

  const { data: completions } = await supabase
    .from('task_completions')
    .select('week_index, day_index, task_index')
    .eq('user_id', session.user.id)

  const { data: outreachRows } = await supabase
    .from('outreach_log')
    .select('*')
    .eq('user_id', session.user.id)
    .gte('log_date', getPKTDateStringWithOffset(-6))

  const { data: noteRow } = await supabase
    .from('checkin_notes')
    .select('note')
    .eq('user_id', session.user.id)
    .eq('note_date', getPKTDateString())
    .maybeSingle()

  return (
    <TodayClient
      userId={session.user.id}
      planStart={planStart}
      todayWeekIndex={weekIndex}
      todayDayIndex={dayIndex}
      totalDaysFromStart={totalDays}
      completions={completions ?? []}
      outreachRows={outreachRows ?? []}
      initialNote={noteRow?.note ?? ''}
      planWeeks={PLAN_WEEKS}
    />
  )
}
