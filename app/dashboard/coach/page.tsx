import { createClient } from '@/lib/supabase/server'
import { daysSince } from '@/lib/pkt'
import { PLAN_WEEKS } from '@/lib/plan-data'
import CoachClient from './CoachClient'

export default async function CoachPage() {
  const supabase = await createClient()
  const { data: { session } } = await supabase.auth.getSession()
  if (!session) return null

  const planStart = process.env.PLAN_START_DATE ?? '2025-05-01'
  const totalDays = daysSince(planStart)
  const weekIndex = Math.min(11, Math.max(0, Math.floor(totalDays / 7)))
  const dayIndex = Math.min(6, Math.max(0, totalDays % 7))

  const [
    { data: prospects },
    { data: projects },
    { data: testimonials },
    { data: offer },
    { count: completionCount },
  ] = await Promise.all([
    supabase.from('prospects').select('*').eq('user_id', session.user.id),
    supabase.from('projects').select('id,name,has_case_study').eq('user_id', session.user.id),
    supabase.from('testimonials').select('id').eq('user_id', session.user.id),
    supabase.from('offer_config').select('dream_outcome,positioning_statement').eq('user_id', session.user.id).maybeSingle(),
    supabase.from('task_completions').select('*', { count: 'exact', head: true }).eq('user_id', session.user.id),
  ])

  const totalPipelineValue = (prospects ?? []).reduce((a: number, p: { project_value_usd?: number }) => a + (p.project_value_usd ?? 0), 0)
  const openProposals = (prospects ?? []).filter((p: { status: string }) => p.status === 'proposal_sent').length
  const caseStudyCount = (projects ?? []).filter((p: { has_case_study: boolean }) => p.has_case_study).length
  const currentWeekData = PLAN_WEEKS[weekIndex]

  const systemData = {
    currentWeek: weekIndex + 1,
    currentDay: dayIndex + 1,
    weekTitle: currentWeekData?.title,
    weekGoal: currentWeekData?.goal,
    pipelineCount: (prospects ?? []).length,
    totalPipelineValue,
    openProposals,
    projectsCount: (projects ?? []).length,
    caseStudiesCount: caseStudyCount,
    testimonialsCount: (testimonials ?? []).length,
    offerComplete: !!(offer?.dream_outcome && offer?.positioning_statement),
    totalTasksCompleted: completionCount ?? 0,
  }

  return (
    <CoachClient
      systemData={systemData}
      contextSummary={{
        week: weekIndex + 1,
        day: dayIndex + 1,
        weekTitle: currentWeekData?.title ?? '',
        pipelineCount: (prospects ?? []).length,
        totalPipelineValue,
        openProposals,
        projectsCount: (projects ?? []).length,
        caseStudiesCount: caseStudyCount,
        testimonialsCount: (testimonials ?? []).length,
        offerComplete: !!(offer?.dream_outcome && offer?.positioning_statement),
      }}
    />
  )
}
