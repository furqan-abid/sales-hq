'use client'

import { useState, useMemo } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Prospect } from '@/lib/types'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Card, CardContent } from '@/components/ui/card'
import { toast } from 'sonner'
import { Pencil, Trash2, Plus } from 'lucide-react'

const STATUSES = ['new','contacted','replied','proposal_sent','negotiating','won','lost','ghosted']
const CHANNELS = ['Upwork','LinkedIn','Cold Email','Referral','Instagram','Other']

const STATUS_COLORS: Record<string, string> = {
  new: 'bg-gray-100 text-gray-700',
  contacted: 'bg-blue-100 text-blue-700',
  replied: 'bg-yellow-100 text-yellow-700',
  proposal_sent: 'bg-indigo-100 text-indigo-700',
  negotiating: 'bg-amber-100 text-amber-700',
  won: 'bg-emerald-100 text-emerald-700',
  lost: 'bg-red-100 text-red-700',
  ghosted: 'bg-gray-100 text-gray-500',
}

const emptyProspect = (): Partial<Prospect> => ({
  company_name: '', contact_name: '', channel: '', status: 'new',
  project_value_usd: undefined, industry: '', notes: '', next_action: '', next_action_date: '',
})

interface Props { userId: string; initialProspects: Prospect[] }

export default function PipelineClient({ userId, initialProspects }: Props) {
  const supabase = createClient()
  const [prospects, setProspects] = useState(initialProspects)
  const [open, setOpen] = useState(false)
  const [form, setForm] = useState<Partial<Prospect>>(emptyProspect())
  const [editingId, setEditingId] = useState<string | null>(null)
  const [saving, setSaving] = useState(false)
  const [filterStatus, setFilterStatus] = useState<string>('all')

  const filtered = useMemo(() => {
    if (filterStatus === 'all') return prospects
    return prospects.filter(p => p.status === filterStatus)
  }, [prospects, filterStatus])

  const active = prospects.filter(p => !['won','lost'].includes(p.status))
  const totalValue = prospects.reduce((a, p) => a + (p.project_value_usd ?? 0), 0)
  const wonThisMonth = prospects.filter(p => p.status === 'won').reduce((a, p) => a + (p.project_value_usd ?? 0), 0)
  const convRate = prospects.length > 0 ? Math.round((prospects.filter(p => p.status === 'won').length / prospects.length) * 100) : 0

  function openAdd() { setForm(emptyProspect()); setEditingId(null); setOpen(true) }
  function openEdit(p: Prospect) { setForm({ ...p }); setEditingId(p.id); setOpen(true) }

  async function save() {
    if (!form.company_name) { toast.error('Company name required'); return }
    setSaving(true)
    if (editingId) {
      const { data, error } = await supabase.from('prospects').update({ ...form, updated_at: new Date().toISOString() }).eq('id', editingId).select().single()
      if (error) { toast.error('Failed to save'); setSaving(false); return }
      setProspects(prev => prev.map(p => p.id === editingId ? data : p))
    } else {
      const { data, error } = await supabase.from('prospects').insert({ ...form, user_id: userId }).select().single()
      if (error) { toast.error('Failed to save'); setSaving(false); return }
      setProspects(prev => [data, ...prev])
    }
    toast.success('Saved')
    setSaving(false)
    setOpen(false)
  }

  async function del(id: string) {
    if (!confirm('Delete this prospect?')) return
    await supabase.from('prospects').delete().eq('id', id)
    setProspects(prev => prev.filter(p => p.id !== id))
    toast.success('Deleted')
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Pipeline CRM</h1>
        <Button onClick={openAdd} className="bg-indigo-600 hover:bg-indigo-700"><Plus className="h-4 w-4 mr-1" /> Add Prospect</Button>
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
        {[
          { label: 'Total Prospects', value: prospects.length },
          { label: 'Active', value: active.length },
          { label: 'Pipeline Value', value: `$${totalValue.toLocaleString()}` },
          { label: 'Won Value', value: `$${wonThisMonth.toLocaleString()}` },
          { label: 'Conversion Rate', value: `${convRate}%` },
        ].map(({ label, value }) => (
          <Card key={label}>
            <CardContent className="pt-4 pb-4">
              <p className="text-xs text-gray-500 mb-1">{label}</p>
              <p className="text-xl font-bold text-gray-900">{value}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Filter */}
      <div className="flex items-center gap-3">
        <Select value={filterStatus} onValueChange={(v: string | null) => setFilterStatus(v ?? 'all')}>
          <SelectTrigger className="w-40"><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Statuses</SelectItem>
            {STATUSES.map(s => <SelectItem key={s} value={s}>{s.replace('_', ' ')}</SelectItem>)}
          </SelectContent>
        </Select>
      </div>

      {filtered.length === 0 ? (
        <Card><CardContent className="py-12 text-center text-gray-500">No prospects yet. Add your first to start tracking your pipeline.</CardContent></Card>
      ) : (
        <Card>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Company</TableHead>
                <TableHead>Contact</TableHead>
                <TableHead>Channel</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Value</TableHead>
                <TableHead>Next Action</TableHead>
                <TableHead>Due</TableHead>
                <TableHead />
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map(p => (
                <TableRow key={p.id}>
                  <TableCell className="font-medium">{p.company_name}</TableCell>
                  <TableCell className="text-sm text-gray-600">{p.contact_name}</TableCell>
                  <TableCell className="text-sm text-gray-600">{p.channel}</TableCell>
                  <TableCell>
                    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${STATUS_COLORS[p.status] ?? ''}`}>
                      {p.status.replace('_', ' ')}
                    </span>
                  </TableCell>
                  <TableCell className="text-sm">{p.project_value_usd ? `$${p.project_value_usd.toLocaleString()}` : '—'}</TableCell>
                  <TableCell className="text-sm max-w-[160px] truncate">{p.next_action}</TableCell>
                  <TableCell className="text-sm text-gray-500">{p.next_action_date}</TableCell>
                  <TableCell>
                    <div className="flex gap-2">
                      <Button variant="ghost" size="sm" onClick={() => openEdit(p)}><Pencil className="h-3.5 w-3.5" /></Button>
                      <Button variant="ghost" size="sm" onClick={() => del(p.id)}><Trash2 className="h-3.5 w-3.5 text-red-500" /></Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>
      )}

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
          <DialogHeader><DialogTitle>{editingId ? 'Edit Prospect' : 'Add Prospect'}</DialogTitle></DialogHeader>
          <div className="space-y-4 py-2">
            <div className="space-y-1">
              <Label>Company Name *</Label>
              <Input value={form.company_name ?? ''} onChange={e => setForm(p => ({ ...p, company_name: e.target.value }))} />
            </div>
            <div className="space-y-1">
              <Label>Contact Name</Label>
              <Input value={form.contact_name ?? ''} onChange={e => setForm(p => ({ ...p, contact_name: e.target.value }))} />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <Label>Channel</Label>
                <Select value={form.channel ?? ''} onValueChange={(v: string | null) => setForm(p => ({ ...p, channel: v ?? '' }))}>
                  <SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
                  <SelectContent>{CHANNELS.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}</SelectContent>
                </Select>
              </div>
              <div className="space-y-1">
                <Label>Status</Label>
                <Select value={form.status ?? 'new'} onValueChange={(v: string | null) => setForm(p => ({ ...p, status: v ?? 'new' }))}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>{STATUSES.map(s => <SelectItem key={s} value={s}>{s.replace('_', ' ')}</SelectItem>)}</SelectContent>
                </Select>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <Label>Est. Value ($)</Label>
                <Input type="number" value={form.project_value_usd ?? ''} onChange={e => setForm(p => ({ ...p, project_value_usd: parseInt(e.target.value) || undefined }))} />
              </div>
              <div className="space-y-1">
                <Label>Industry</Label>
                <Input value={form.industry ?? ''} onChange={e => setForm(p => ({ ...p, industry: e.target.value }))} />
              </div>
            </div>
            <div className="space-y-1">
              <Label>Next Action</Label>
              <Textarea value={form.next_action ?? ''} onChange={e => setForm(p => ({ ...p, next_action: e.target.value }))} rows={2} />
            </div>
            <div className="space-y-1">
              <Label>Follow-up Date</Label>
              <Input type="date" value={form.next_action_date ?? ''} onChange={e => setForm(p => ({ ...p, next_action_date: e.target.value }))} />
            </div>
            <div className="space-y-1">
              <Label>Notes</Label>
              <Textarea value={form.notes ?? ''} onChange={e => setForm(p => ({ ...p, notes: e.target.value }))} rows={3} />
            </div>
            <div className="flex gap-2 pt-2">
              <Button onClick={save} disabled={saving} className="bg-indigo-600 hover:bg-indigo-700">{saving ? 'Saving...' : 'Save'}</Button>
              <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
