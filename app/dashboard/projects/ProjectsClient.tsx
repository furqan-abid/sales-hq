'use client'

import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Project, Testimonial } from '@/lib/types'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Checkbox } from '@/components/ui/checkbox'
import { Badge } from '@/components/ui/badge'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { toast } from 'sonner'
import { Pencil, Trash2, Plus } from 'lucide-react'

interface Props {
  userId: string
  initialProjects: Project[]
  initialTestimonials: Testimonial[]
}

const emptyProject = (): Partial<Project> => ({
  name: '', industry: '', description: '', tech_stack: '',
  timeline_days: undefined, result_summary: '', has_case_study: false,
  case_study_html: '', client_quote: '',
})

const emptyTestimonial = (): Partial<Testimonial> => ({
  client_name: '', client_title: '', quote: '', platform: '', project_id: undefined,
})

const PLATFORMS = ['Upwork', 'LinkedIn', 'Email', 'Google', 'Other']

export default function ProjectsClient({ userId, initialProjects, initialTestimonials }: Props) {
  const supabase = createClient()
  const [projects, setProjects] = useState(initialProjects)
  const [testimonials, setTestimonials] = useState(initialTestimonials)

  const [projOpen, setProjOpen] = useState(false)
  const [projForm, setProjForm] = useState<Partial<Project>>(emptyProject())
  const [editingProjId, setEditingProjId] = useState<string | null>(null)
  const [projSaving, setProjSaving] = useState(false)

  const [testOpen, setTestOpen] = useState(false)
  const [testForm, setTestForm] = useState<Partial<Testimonial>>(emptyTestimonial())
  const [editingTestId, setEditingTestId] = useState<string | null>(null)
  const [testSaving, setTestSaving] = useState(false)

  function openAddProject() { setProjForm(emptyProject()); setEditingProjId(null); setProjOpen(true) }
  function openEditProject(p: Project) { setProjForm({ ...p }); setEditingProjId(p.id); setProjOpen(true) }

  async function saveProject() {
    if (!projForm.name) { toast.error('Project name required'); return }
    setProjSaving(true)
    if (editingProjId) {
      const { data, error } = await supabase.from('projects').update({ ...projForm, updated_at: new Date().toISOString() }).eq('id', editingProjId).select().single()
      if (error) { toast.error('Failed to save'); setProjSaving(false); return }
      setProjects(prev => prev.map(p => p.id === editingProjId ? data : p))
    } else {
      const { data, error } = await supabase.from('projects').insert({ ...projForm, user_id: userId }).select().single()
      if (error) { toast.error('Failed to save'); setProjSaving(false); return }
      setProjects(prev => [data, ...prev])
    }
    toast.success('Saved')
    setProjSaving(false)
    setProjOpen(false)
  }

  async function deleteProject(id: string) {
    if (!confirm('Delete this project?')) return
    await supabase.from('projects').delete().eq('id', id)
    setProjects(prev => prev.filter(p => p.id !== id))
    toast.success('Deleted')
  }

  function openAddTest() { setTestForm(emptyTestimonial()); setEditingTestId(null); setTestOpen(true) }
  function openEditTest(t: Testimonial) { setTestForm({ ...t }); setEditingTestId(t.id); setTestOpen(true) }

  async function saveTestimonial() {
    if (!testForm.client_name || !testForm.quote) { toast.error('Client name and quote required'); return }
    setTestSaving(true)
    if (editingTestId) {
      const { data, error } = await supabase.from('testimonials').update({ ...testForm }).eq('id', editingTestId).select().single()
      if (error) { toast.error('Failed to save'); setTestSaving(false); return }
      setTestimonials(prev => prev.map(t => t.id === editingTestId ? data : t))
    } else {
      const { data, error } = await supabase.from('testimonials').insert({ ...testForm, user_id: userId }).select().single()
      if (error) { toast.error('Failed to save'); setTestSaving(false); return }
      setTestimonials(prev => [data, ...prev])
    }
    toast.success('Saved')
    setTestSaving(false)
    setTestOpen(false)
  }

  async function deleteTestimonial(id: string) {
    if (!confirm('Delete this testimonial?')) return
    await supabase.from('testimonials').delete().eq('id', id)
    setTestimonials(prev => prev.filter(t => t.id !== id))
    toast.success('Deleted')
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Projects & Case Studies</h1>
        <Button onClick={openAddProject} className="bg-indigo-600 hover:bg-indigo-700">
          <Plus className="h-4 w-4 mr-1" /> Add Project
        </Button>
      </div>

      {projects.length === 0 ? (
        <Card><CardContent className="py-12 text-center text-gray-500">
          No projects yet. Add your first project to start building your proof library.
        </CardContent></Card>
      ) : (
        <Card>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Industry</TableHead>
                <TableHead>Stack</TableHead>
                <TableHead>Days</TableHead>
                <TableHead>Result</TableHead>
                <TableHead>Case Study</TableHead>
                <TableHead />
              </TableRow>
            </TableHeader>
            <TableBody>
              {projects.map(p => (
                <TableRow key={p.id}>
                  <TableCell className="font-medium">{p.name}</TableCell>
                  <TableCell className="text-sm text-gray-600">{p.industry}</TableCell>
                  <TableCell className="text-sm text-gray-600">{p.tech_stack}</TableCell>
                  <TableCell className="text-sm">{p.timeline_days}</TableCell>
                  <TableCell className="text-sm max-w-[200px] truncate">{p.result_summary}</TableCell>
                  <TableCell>
                    {p.has_case_study ? <Badge className="bg-emerald-100 text-emerald-700">Yes</Badge> : <Badge variant="outline">No</Badge>}
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-2">
                      <Button variant="ghost" size="sm" onClick={() => openEditProject(p)}><Pencil className="h-3.5 w-3.5" /></Button>
                      <Button variant="ghost" size="sm" onClick={() => deleteProject(p.id)}><Trash2 className="h-3.5 w-3.5 text-red-500" /></Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>
      )}

      {/* Testimonials */}
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-gray-900">Testimonials</h2>
        <Button onClick={openAddTest} variant="outline">
          <Plus className="h-4 w-4 mr-1" /> Add Testimonial
        </Button>
      </div>

      {testimonials.length === 0 ? (
        <Card><CardContent className="py-8 text-center text-gray-500">No testimonials yet.</CardContent></Card>
      ) : (
        <Card>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Client</TableHead>
                <TableHead>Title</TableHead>
                <TableHead>Quote</TableHead>
                <TableHead>Platform</TableHead>
                <TableHead />
              </TableRow>
            </TableHeader>
            <TableBody>
              {testimonials.map(t => (
                <TableRow key={t.id}>
                  <TableCell className="font-medium">{t.client_name}</TableCell>
                  <TableCell className="text-sm text-gray-600">{t.client_title}</TableCell>
                  <TableCell className="text-sm max-w-[250px] truncate">{t.quote}</TableCell>
                  <TableCell><Badge variant="outline">{t.platform}</Badge></TableCell>
                  <TableCell>
                    <div className="flex gap-2">
                      <Button variant="ghost" size="sm" onClick={() => openEditTest(t)}><Pencil className="h-3.5 w-3.5" /></Button>
                      <Button variant="ghost" size="sm" onClick={() => deleteTestimonial(t.id)}><Trash2 className="h-3.5 w-3.5 text-red-500" /></Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>
      )}

      {/* Project Form Modal */}
      <Dialog open={projOpen} onOpenChange={setProjOpen}>
        <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
          <DialogHeader><DialogTitle>{editingProjId ? 'Edit Project' : 'Add Project'}</DialogTitle></DialogHeader>
          <div className="space-y-4 py-2">
            {[
              ['Project Name *', 'name', 'text'],
              ['Client Industry', 'industry', 'text'],
              ['Tech Stack', 'tech_stack', 'text'],
              ['Timeline (days)', 'timeline_days', 'number'],
            ].map(([label, key, type]) => (
              <div key={key as string} className="space-y-1">
                <Label>{label}</Label>
                <Input
                  type={type as string}
                  value={(projForm as Record<string, unknown>)[key as string] as string ?? ''}
                  onChange={e => setProjForm(prev => ({ ...prev, [key as string]: type === 'number' ? parseInt(e.target.value) || '' : e.target.value }))}
                />
              </div>
            ))}
            {[
              ['What Was Built', 'description'],
              ['Result Summary', 'result_summary'],
              ['Client Quote', 'client_quote'],
            ].map(([label, key]) => (
              <div key={key as string} className="space-y-1">
                <Label>{label}</Label>
                <Textarea
                  value={(projForm as Record<string, unknown>)[key as string] as string ?? ''}
                  onChange={e => setProjForm(prev => ({ ...prev, [key as string]: e.target.value }))}
                  rows={2}
                />
              </div>
            ))}
            <div className="flex items-center gap-2">
              <Checkbox
                id="has-case-study"
                checked={projForm.has_case_study ?? false}
                onCheckedChange={v => setProjForm(prev => ({ ...prev, has_case_study: !!v }))}
              />
              <Label htmlFor="has-case-study">Has Case Study</Label>
            </div>
            {projForm.has_case_study && (
              <div className="space-y-1">
                <Label>Case Study (HTML/Markdown)</Label>
                <Textarea value={projForm.case_study_html ?? ''} onChange={e => setProjForm(prev => ({ ...prev, case_study_html: e.target.value }))} rows={5} />
              </div>
            )}
            <div className="flex gap-2 pt-2">
              <Button onClick={saveProject} disabled={projSaving} className="bg-indigo-600 hover:bg-indigo-700">
                {projSaving ? 'Saving...' : 'Save'}
              </Button>
              <Button variant="outline" onClick={() => setProjOpen(false)}>Cancel</Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Testimonial Form Modal */}
      <Dialog open={testOpen} onOpenChange={setTestOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader><DialogTitle>{editingTestId ? 'Edit Testimonial' : 'Add Testimonial'}</DialogTitle></DialogHeader>
          <div className="space-y-4 py-2">
            <div className="space-y-1">
              <Label>Client Name *</Label>
              <Input value={testForm.client_name ?? ''} onChange={e => setTestForm(p => ({ ...p, client_name: e.target.value }))} />
            </div>
            <div className="space-y-1">
              <Label>Client Title</Label>
              <Input value={testForm.client_title ?? ''} onChange={e => setTestForm(p => ({ ...p, client_title: e.target.value }))} />
            </div>
            <div className="space-y-1">
              <Label>Quote *</Label>
              <Textarea value={testForm.quote ?? ''} onChange={e => setTestForm(p => ({ ...p, quote: e.target.value }))} rows={3} />
            </div>
            <div className="space-y-1">
              <Label>Platform</Label>
              <Select value={testForm.platform ?? ''} onValueChange={v => setTestForm(p => ({ ...p, platform: v }))}>
                <SelectTrigger><SelectValue placeholder="Select platform" /></SelectTrigger>
                <SelectContent>{PLATFORMS.map(pl => <SelectItem key={pl} value={pl}>{pl}</SelectItem>)}</SelectContent>
              </Select>
            </div>
            <div className="space-y-1">
              <Label>Link to Project</Label>
              <Select value={testForm.project_id ?? 'none'} onValueChange={v => setTestForm(p => ({ ...p, project_id: v === 'none' ? undefined : v }))}>
                <SelectTrigger><SelectValue placeholder="Select project (optional)" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="none">None</SelectItem>
                  {projects.map(p => <SelectItem key={p.id} value={p.id}>{p.name}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div className="flex gap-2 pt-2">
              <Button onClick={saveTestimonial} disabled={testSaving} className="bg-indigo-600 hover:bg-indigo-700">
                {testSaving ? 'Saving...' : 'Save'}
              </Button>
              <Button variant="outline" onClick={() => setTestOpen(false)}>Cancel</Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
