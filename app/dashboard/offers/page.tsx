import { createClient } from '@/lib/supabase/server'
import OffersClient from './OffersClient'

export default async function OffersPage() {
  const supabase = await createClient()
  const { data: { session } } = await supabase.auth.getSession()
  if (!session) return null

  const { data: offer } = await supabase
    .from('offer_config')
    .select('*')
    .eq('user_id', session.user.id)
    .maybeSingle()

  return <OffersClient userId={session.user.id} initialOffer={offer} />
}
