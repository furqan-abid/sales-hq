'use client'

import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { formatPKT, getPKTDateString } from '@/lib/pkt'

export default function DashboardHeader({ userEmail }: { userEmail: string }) {
  const router = useRouter()

  async function signOut() {
    const supabase = createClient()
    await supabase.auth.signOut()
    router.push('/login')
    router.refresh()
  }

  return (
    <header className="bg-white border-b border-gray-200 px-6 py-3 flex items-center justify-between shrink-0">
      <span className="text-indigo-700 font-bold text-base">Sales & Marketing HQ</span>
      <span className="text-sm text-gray-600 font-medium">{formatPKT(getPKTDateString())}</span>
      <div className="flex items-center gap-3">
        <span className="text-sm text-gray-500">{userEmail}</span>
        <Button variant="outline" size="sm" onClick={signOut}>Sign Out</Button>
      </div>
    </header>
  )
}
