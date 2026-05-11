import { createClient } from '@/lib/supabase/server'
import ProjectsClient from './ProjectsClient'

export default async function ProjectsPage() {
  const supabase = await createClient()
  const { data: { session } } = await supabase.auth.getSession()
  if (!session) return null

  const [{ data: projects }, { data: testimonials }] = await Promise.all([
    supabase.from('projects').select('*').eq('user_id', session.user.id).order('created_at', { ascending: false }),
    supabase.from('testimonials').select('*').eq('user_id', session.user.id).order('created_at', { ascending: false }),
  ])

  return (
    <ProjectsClient
      userId={session.user.id}
      initialProjects={projects ?? []}
      initialTestimonials={testimonials ?? []}
    />
  )
}
