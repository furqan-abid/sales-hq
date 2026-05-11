'use client'

import { useState, useRef, useCallback } from 'react'
import { createClient } from '@/lib/supabase/client'
import { OfferConfig } from '@/lib/types'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Plus, X } from 'lucide-react'
import { toast } from 'sonner'

interface Props { userId: string; initialOffer: OfferConfig | null }

const defaultOffer = (userId: string): Partial<OfferConfig> => ({
  user_id: userId,
  dream_outcome: '', perceived_likelihood: '', time_to_result: '', effort_and_sacrifice: '',
  bonuses: [], guarantee: '', dream_buyer_persona: '', godfather_offer_hook: '',
  tier1_name: 'Essential', tier1_price_usd: undefined, tier1_deliverables: [],
  tier2_name: 'Professional', tier2_price_usd: undefined, tier2_deliverables: [],
  tier3_name: 'Enterprise', tier3_price_usd: undefined, tier3_deliverables: [],
  positioning_statement: '', target_niche: '',
})

export default function OffersClient({ userId, initialOffer }: Props) {
  const supabase = createClient()
  const [offer, setOffer] = useState<Partial<OfferConfig>>(initialOffer ?? defaultOffer(userId))
  const [saving, setSaving] = useState(false)
  const [savedAt, setSavedAt] = useState<string | null>(initialOffer ? 'Saved' : null)
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)

  const persist = useCallback(async (data: Partial<OfferConfig>) => {
    setSaving(true)
    const payload = { ...data, user_id: userId, updated_at: new Date().toISOString() }
    await supabase.from('offer_config').upsert(payload, { onConflict: 'user_id' })
    setSaving(false)
    setSavedAt(new Date().toLocaleTimeString())
  }, [userId, supabase])

  function update(patch: Partial<OfferConfig>) {
    const next = { ...offer, ...patch }
    setOffer(next)
    if (timer.current) clearTimeout(timer.current)
    timer.current = setTimeout(() => persist(next), 1000)
  }

  function field(key: keyof OfferConfig, multiline = true) {
    return {
      value: (offer[key] as string) ?? '',
      onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => update({ [key]: e.target.value } as Partial<OfferConfig>),
    }
  }

  // Bonuses
  const bonuses = (offer.bonuses as { name: string; value_usd: number; description: string }[]) ?? []
  function addBonus() { update({ bonuses: [...bonuses, { name: '', value_usd: 0, description: '' }] }) }
  function updateBonus(i: number, patch: object) {
    const next = bonuses.map((b, idx) => idx === i ? { ...b, ...patch } : b)
    update({ bonuses: next })
  }
  function removeBonus(i: number) { update({ bonuses: bonuses.filter((_, idx) => idx !== i) }) }

  // Tier deliverables
  function tierDeliverables(tier: 1 | 2 | 3) {
    const key = `tier${tier}_deliverables` as keyof OfferConfig
    return (offer[key] as string[]) ?? []
  }
  function addDeliverable(tier: 1 | 2 | 3) {
    const key = `tier${tier}_deliverables` as keyof OfferConfig
    update({ [key]: [...tierDeliverables(tier), ''] } as Partial<OfferConfig>)
  }
  function updateDeliverable(tier: 1 | 2 | 3, i: number, val: string) {
    const key = `tier${tier}_deliverables` as keyof OfferConfig
    const arr = [...tierDeliverables(tier)]
    arr[i] = val
    update({ [key]: arr } as Partial<OfferConfig>)
  }
  function removeDeliverable(tier: 1 | 2 | 3, i: number) {
    const key = `tier${tier}_deliverables` as keyof OfferConfig
    update({ [key]: tierDeliverables(tier).filter((_, idx) => idx !== i) } as Partial<OfferConfig>)
  }

  const SaveIndicator = () => (
    <span className="text-xs text-gray-400">{saving ? 'Saving...' : savedAt ? `Saved ✓ ${savedAt}` : ''}</span>
  )

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Offer Builder</h1>
        <SaveIndicator />
      </div>

      {/* Grand Slam Offer */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <CardTitle className="text-base">Grand Slam Offer</CardTitle>
            <Badge className="bg-indigo-100 text-indigo-700">Hormozi</Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {[
            { label: 'Dream Outcome', key: 'dream_outcome', hint: 'The transformation you deliver' },
            { label: 'Perceived Likelihood', key: 'perceived_likelihood', hint: 'Why they will definitely get the result' },
            { label: 'Effort & Sacrifice', key: 'effort_and_sacrifice', hint: 'How easy it is on the client' },
            { label: 'Guarantee', key: 'guarantee', hint: 'Your risk-reversal statement' },
          ].map(({ label, key, hint }) => (
            <div key={key} className="space-y-1">
              <Label>{label} <span className="text-gray-400 font-normal text-xs">— {hint}</span></Label>
              <Textarea {...field(key as keyof OfferConfig)} rows={2} />
            </div>
          ))}
          <div className="space-y-1">
            <Label>Time to Result <span className="text-gray-400 font-normal text-xs">— How fast</span></Label>
            <Input {...field('time_to_result')} />
          </div>
          <div>
            <div className="flex items-center justify-between mb-2">
              <Label>Bonuses</Label>
              <Button size="sm" variant="outline" onClick={addBonus}><Plus className="h-3.5 w-3.5 mr-1" /> Add Bonus</Button>
            </div>
            <div className="space-y-3">
              {bonuses.map((b, i) => (
                <div key={i} className="border rounded-lg p-3 space-y-2 relative">
                  <Button variant="ghost" size="sm" className="absolute top-2 right-2 h-6 w-6 p-0" onClick={() => removeBonus(i)}>
                    <X className="h-3 w-3 text-gray-400" />
                  </Button>
                  <div className="grid grid-cols-2 gap-2">
                    <div className="space-y-1">
                      <Label className="text-xs">Bonus Name</Label>
                      <Input value={b.name} onChange={e => updateBonus(i, { name: e.target.value })} className="h-8 text-sm" />
                    </div>
                    <div className="space-y-1">
                      <Label className="text-xs">Value ($)</Label>
                      <Input type="number" value={b.value_usd} onChange={e => updateBonus(i, { value_usd: parseInt(e.target.value) || 0 })} className="h-8 text-sm" />
                    </div>
                  </div>
                  <div className="space-y-1">
                    <Label className="text-xs">Description</Label>
                    <Input value={b.description} onChange={e => updateBonus(i, { description: e.target.value })} className="h-8 text-sm" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Godfather Offer */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <CardTitle className="text-base">Godfather Offer</CardTitle>
            <Badge className="bg-amber-100 text-amber-700">Suby</Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-1">
            <Label>Dream Buyer Persona</Label>
            <Textarea {...field('dream_buyer_persona')} rows={4} placeholder="Full persona — name, company size, role, frustrations..." />
          </div>
          <div className="space-y-1">
            <Label>Godfather Hook</Label>
            <Textarea {...field('godfather_offer_hook')} rows={2} placeholder="The one line that makes refusal feel foolish..." />
          </div>
        </CardContent>
      </Card>

      {/* 3-Tier Pricing */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <CardTitle className="text-base">3-Tier Value Pricing</CardTitle>
            <Badge className="bg-emerald-100 text-emerald-700">Stark</Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {([1, 2, 3] as (1 | 2 | 3)[]).map(tier => {
              const nameKey = `tier${tier}_name` as keyof OfferConfig
              const priceKey = `tier${tier}_price_usd` as keyof OfferConfig
              return (
                <div key={tier} className={`border rounded-xl p-4 space-y-3 ${tier === 2 ? 'border-indigo-400 shadow-sm' : ''}`}>
                  {tier === 2 && <Badge className="bg-indigo-600 text-white text-xs w-full text-center justify-center">MOST POPULAR</Badge>}
                  <div className="space-y-1">
                    <Label className="text-xs">Tier Name</Label>
                    <Input value={(offer[nameKey] as string) ?? ''} onChange={e => update({ [nameKey]: e.target.value } as Partial<OfferConfig>)} className="h-8 text-sm" />
                  </div>
                  <div className="space-y-1">
                    <Label className="text-xs">Price ($)</Label>
                    <Input type="number" value={(offer[priceKey] as number) ?? ''} onChange={e => update({ [priceKey]: parseInt(e.target.value) || undefined } as Partial<OfferConfig>)} className="h-8 text-sm" />
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <Label className="text-xs">Deliverables</Label>
                      <Button size="sm" variant="ghost" className="h-6 px-2 text-xs" onClick={() => addDeliverable(tier)}>
                        <Plus className="h-3 w-3 mr-1" /> Add
                      </Button>
                    </div>
                    {tierDeliverables(tier).map((d, i) => (
                      <div key={i} className="flex gap-1">
                        <Input value={d} onChange={e => updateDeliverable(tier, i, e.target.value)} className="h-7 text-xs" />
                        <Button variant="ghost" size="sm" className="h-7 w-7 p-0 shrink-0" onClick={() => removeDeliverable(tier, i)}>
                          <X className="h-3 w-3 text-gray-400" />
                        </Button>
                      </div>
                    ))}
                  </div>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>

      {/* Positioning */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <CardTitle className="text-base">Positioning</CardTitle>
            <Badge className="bg-rose-100 text-rose-700">patio11</Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-1">
            <Label>Positioning Statement <span className="text-gray-400 font-normal text-xs">— I help [who] achieve [what] without [pain]</span></Label>
            <Input {...field('positioning_statement')} />
          </div>
          <div className="space-y-1">
            <Label>Target Niche <span className="text-gray-400 font-normal text-xs">— High-margin US industry you focus on</span></Label>
            <Input {...field('target_niche')} />
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
