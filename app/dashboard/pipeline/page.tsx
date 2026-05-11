import { createClient } from '@/lib/supabase/server'
import PipelineClient from './PipelineClient'

export default async function PipelinePage() {
  const supabase = await createClient()
  const { data: { session } } = await supabase.auth.getSession()
  if (!session) return null

  const { data: prospects } = await supabase
    .from('prospects')
    .select('*')
    .eq('user_id', session.user.id)
    .order('created_at', { ascending: false })

  return <PipelineClient userId={session.user.id} initialProspects={prospects ?? []} />
}
