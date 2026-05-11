'use client'

import { useState, useRef } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Textarea } from '@/components/ui/textarea'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { BrainCircuit, Send } from 'lucide-react'

interface ContextSummary {
  week: number; day: number; weekTitle: string;
  pipelineCount: number; totalPipelineValue: number; openProposals: number;
  projectsCount: number; caseStudiesCount: number; testimonialsCount: number;
  offerComplete: boolean;
}

interface Props {
  systemData: Record<string, unknown>
  contextSummary: ContextSummary
}

const QUICK_PROMPTS = [
  { label: 'Analyze my pipeline', prompt: 'Analyze my current pipeline. I have {pipelineCount} prospects worth ${totalPipelineValue} total, with {openProposals} open proposals. What should I do right now to move deals forward?' },
  { label: 'Review my offer', prompt: 'Review the state of my offer. My offer completeness is {offerComplete}. What are the most important parts I should work on to make my Grand Slam Offer irresistible?' },
  { label: 'What should I focus on today?', prompt: 'I\'m on Week {week}, Day {day} — "{weekTitle}". Given my pipeline of {pipelineCount} prospects and {caseStudiesCount} case studies, what is the single most important action I should take today?' },
  { label: 'Am I on track for this week?', prompt: 'Am I on track for this week? I\'m on Week {week} — "{weekTitle}". I have {pipelineCount} total prospects, {openProposals} open proposals, {caseStudiesCount} case studies, and {testimonialsCount} testimonials. Give me an honest assessment.' },
]

function fillPrompt(template: string, ctx: ContextSummary): string {
  return template
    .replace('{pipelineCount}', String(ctx.pipelineCount))
    .replace('{totalPipelineValue}', ctx.totalPipelineValue.toLocaleString())
    .replace('{openProposals}', String(ctx.openProposals))
    .replace('{week}', String(ctx.week))
    .replace('{day}', String(ctx.day))
    .replace('{weekTitle}', ctx.weekTitle)
    .replace('{caseStudiesCount}', String(ctx.caseStudiesCount))
    .replace('{testimonialsCount}', String(ctx.testimonialsCount))
    .replace('{offerComplete}', ctx.offerComplete ? 'complete' : 'incomplete')
}

export default function CoachClient({ systemData, contextSummary }: Props) {
  const [prompt, setPrompt] = useState('')
  const [response, setResponse] = useState('')
  const [loading, setLoading] = useState(false)
  const abortRef = useRef<AbortController | null>(null)

  async function ask() {
    if (!prompt.trim() || loading) return
    setLoading(true)
    setResponse('')
    if (abortRef.current) abortRef.current.abort()
    abortRef.current = new AbortController()

    try {
      const res = await fetch('/api/coach', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [{ role: 'user', content: prompt }],
          systemData,
        }),
        signal: abortRef.current.signal,
      })

      if (!res.ok) { setResponse('Error: Failed to get a response.'); setLoading(false); return }

      const reader = res.body?.getReader()
      const decoder = new TextDecoder()
      if (!reader) return

      let full = ''
      while (true) {
        const { done, value } = await reader.read()
        if (done) break
        const chunk = decoder.decode(value, { stream: true })
        // Parse SSE / raw stream from Anthropic SDK
        const lines = chunk.split('\n')
        for (const line of lines) {
          if (line.startsWith('data: ')) {
            try {
              const data = JSON.parse(line.slice(6))
              if (data.type === 'content_block_delta' && data.delta?.text) {
                full += data.delta.text
                setResponse(full)
              }
            } catch {}
          } else if (line.trim()) {
            full += line
            setResponse(full)
          }
        }
      }
    } catch (e: unknown) {
      if ((e as Error).name !== 'AbortError') setResponse('Error getting response. Check your ANTHROPIC_API_KEY.')
    }
    setLoading(false)
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">AI Coach</h1>

      {/* Context Panel */}
      <Card>
        <CardHeader><CardTitle className="text-sm text-gray-600 font-medium">Business Snapshot</CardTitle></CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { label: 'Current Week', value: `Week ${contextSummary.week}, Day ${contextSummary.day}` },
              { label: 'Pipeline', value: `${contextSummary.pipelineCount} prospects` },
              { label: 'Pipeline Value', value: `$${contextSummary.totalPipelineValue.toLocaleString()}` },
              { label: 'Open Proposals', value: contextSummary.openProposals },
              { label: 'Projects', value: contextSummary.projectsCount },
              { label: 'Case Studies', value: contextSummary.caseStudiesCount },
              { label: 'Testimonials', value: contextSummary.testimonialsCount },
              { label: 'Offer', value: contextSummary.offerComplete ? 'Complete' : 'Incomplete' },
            ].map(({ label, value }) => (
              <div key={label}>
                <p className="text-xs text-gray-500">{label}</p>
                <p className="text-sm font-semibold text-gray-900">{value}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Quick Prompts */}
      <div className="flex flex-wrap gap-2">
        {QUICK_PROMPTS.map(({ label, prompt: tmpl }) => (
          <Button
            key={label}
            variant="outline"
            size="sm"
            onClick={() => setPrompt(fillPrompt(tmpl, contextSummary))}
          >
            {label}
          </Button>
        ))}
      </div>

      {/* Chat */}
      <Card>
        <CardContent className="pt-4 space-y-3">
          <Textarea
            placeholder="Ask your coach anything about your business, pipeline, offers, or strategy..."
            value={prompt}
            onChange={e => setPrompt(e.target.value)}
            rows={4}
            onKeyDown={e => { if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) ask() }}
          />
          <Button onClick={ask} disabled={loading || !prompt.trim()} className="bg-indigo-600 hover:bg-indigo-700">
            <BrainCircuit className="h-4 w-4 mr-2" />
            {loading ? 'Thinking...' : 'Ask Coach'}
            {!loading && <Send className="h-3.5 w-3.5 ml-2" />}
          </Button>
        </CardContent>
      </Card>

      {response && (
        <Card>
          <CardContent className="pt-4">
            <div className="prose prose-sm max-w-none text-gray-800 whitespace-pre-wrap leading-relaxed">
              {response}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
