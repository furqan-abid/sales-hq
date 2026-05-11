'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import { createClient } from '@/lib/supabase/client'
import { PLAN_WEEKS, PlanWeek } from '@/lib/plan-data'
import { getPKTDateString, formatPKT, getPKTDateStringWithOffset, daysSince } from '@/lib/pkt'
import { ExpertBadge, parseTask } from '@/components/ExpertBadge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Checkbox } from '@/components/ui/checkbox'
import { Textarea } from '@/components/ui/textarea'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { toast } from 'sonner'
import confetti from 'canvas-confetti'
import { ChevronLeft, ChevronRight } from 'lucide-react'

interface Props {
  userId: string
  planStart: string
  todayWeekIndex: number
  todayDayIndex: number
  totalDaysFromStart: number
  completions: { week_index: number; day_index: number; task_index: number }[]
  outreachRows: { log_date: string; channel: string; count: number }[]
  initialNote: string
  planWeeks: PlanWeek[]
}

const OUTREACH_CHANNELS = ['Upwork Proposals', 'LinkedIn DMs', 'Cold Emails', 'Instagram DMs', 'Other']

export default function TodayClient({
  userId, planStart, todayWeekIndex, todayDayIndex, totalDaysFromStart,
  completions, outreachRows, initialNote, planWeeks,
}: Props) {
  const supabase = createClient()
  const [viewOffset, setViewOffset] = useState(0)
  const [checked, setChecked] = useState<Set<number>>(() => {
    const s = new Set<number>()
    completions.forEach(c => {
      if (c.week_index === todayWeekIndex && c.day_index === todayDayIndex) s.add(c.task_index)
    })
    return s
  })
  const [allCompletions, setAllCompletions] = useState(completions)

  const effectiveDiff = totalDaysFromStart + viewOffset
  const weekIndex = Math.min(11, Math.max(0, Math.floor(effectiveDiff / 7)))
  const dayIndex = Math.min(6, Math.max(0, effectiveDiff % 7))
  const isBeforeStart = effectiveDiff < 0
  const isAfterEnd = effectiveDiff >= 12 * 7

  const currentWeek = planWeeks[weekIndex]
  const currentDayTasks = isBeforeStart || isAfterEnd ? [] : (currentWeek?.days[dayIndex] ?? [])

  const viewDateStr = getPKTDateStringWithOffset(viewOffset)

  const checkedForView = new Set<number>(
    allCompletions
      .filter(c => c.week_index === weekIndex && c.day_index === dayIndex)
      .map(c => c.task_index)
  )
  const [localChecked, setLocalChecked] = useState<Set<number>>(checkedForView)

  useEffect(() => {
    const s = new Set<number>(
      allCompletions
        .filter(c => c.week_index === weekIndex && c.day_index === dayIndex)
        .map(c => c.task_index)
    )
    setLocalChecked(s)
  }, [viewOffset, weekIndex, dayIndex, allCompletions])

  const totalTasks = currentDayTasks.length
  const allDone = totalTasks > 0 && localChecked.size >= totalTasks
  const confettiFired = useRef(false)

  useEffect(() => {
    if (allDone && !confettiFired.current) {
      confettiFired.current = true
      confetti({ particleCount: 120, spread: 70, origin: { y: 0.6 } })
    }
    if (!allDone) confettiFired.current = false
  }, [allDone])

  async function toggleTask(taskIndex: number) {
    const nowChecked = localChecked.has(taskIndex)
    setLocalChecked(prev => {
      const next = new Set(prev)
      if (nowChecked) next.delete(taskIndex)
      else next.add(taskIndex)
      return next
    })
    if (nowChecked) {
      await supabase.from('task_completions').delete().match({
        user_id: userId, week_index: weekIndex, day_index: dayIndex, task_index: taskIndex,
      })
      setAllCompletions(prev => prev.filter(c =>
        !(c.week_index === weekIndex && c.day_index === dayIndex && c.task_index === taskIndex)
      ))
    } else {
      await supabase.from('task_completions').upsert({
        user_id: userId, week_index: weekIndex, day_index: dayIndex, task_index: taskIndex,
      })
      setAllCompletions(prev => [...prev, { week_index: weekIndex, day_index: dayIndex, task_index: taskIndex }])
    }
  }

  // Goals (stored with task_index = 100 + goal index)
  const weekGoals = currentWeek?.goals ?? []
  async function toggleGoal(goalIndex: number) {
    const ti = 100 + goalIndex
    const nowChecked = localChecked.has(ti)
    setLocalChecked(prev => {
      const next = new Set(prev)
      if (nowChecked) { next.delete(ti) } else { next.add(ti) }
      return next
    })
    if (nowChecked) {
      await supabase.from('task_completions').delete().match({
        user_id: userId, week_index: weekIndex, day_index: dayIndex, task_index: ti,
      })
      setAllCompletions(prev => prev.filter(c =>
        !(c.week_index === weekIndex && c.day_index === dayIndex && c.task_index === ti)
      ))
    } else {
      await supabase.from('task_completions').upsert({
        user_id: userId, week_index: weekIndex, day_index: dayIndex, task_index: ti,
      })
      setAllCompletions(prev => [...prev, { week_index: weekIndex, day_index: dayIndex, task_index: ti }])
    }
  }

  // Outreach
  const todayStr = getPKTDateString()
  const [outreach, setOutreach] = useState<Record<string, number>>(() => {
    const m: Record<string, number> = {}
    OUTREACH_CHANNELS.forEach(ch => { m[ch] = 0 })
    outreachRows.filter(r => r.log_date === todayStr).forEach(r => { m[r.channel] = r.count })
    return m
  })

  async function saveOutreach(channel: string, count: number) {
    await supabase.from('outreach_log').upsert({
      user_id: userId, log_date: todayStr, channel, count,
    }, { onConflict: 'user_id,log_date,channel' })
    toast.success('Outreach saved')
  }

  const todayTotal = Object.values(outreach).reduce((a, b) => a + b, 0)
  const weekTotal = outreachRows.reduce((a, r) => a + r.count, 0)

  // Daily note
  const [note, setNote] = useState(initialNote)
  const noteTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const [noteSaving, setNoteSaving] = useState(false)

  const saveNote = useCallback(async (val: string) => {
    setNoteSaving(true)
    await supabase.from('checkin_notes').upsert(
      { user_id: userId, note_date: todayStr, note: val },
      { onConflict: 'user_id,note_date' }
    )
    setNoteSaving(false)
  }, [userId, todayStr, supabase])

  function handleNoteChange(val: string) {
    setNote(val)
    if (noteTimer.current) clearTimeout(noteTimer.current)
    noteTimer.current = setTimeout(() => saveNote(val), 1000)
  }

  const phaseColor = currentWeek?.color ?? '#4F46E5'

  return (
    <div className="space-y-6">
      {/* Day Nav */}
      <div className="flex items-center gap-3">
        <Button variant="outline" size="sm" onClick={() => setViewOffset(v => v - 1)}>
          <ChevronLeft className="h-4 w-4 mr-1" /> Yesterday
        </Button>
        <Button
          variant={viewOffset === 0 ? 'default' : 'outline'}
          size="sm"
          className={viewOffset === 0 ? 'bg-indigo-600 hover:bg-indigo-700' : ''}
          onClick={() => setViewOffset(0)}
        >
          Today
        </Button>
        <Button variant="outline" size="sm" onClick={() => setViewOffset(v => v + 1)}>
          Tomorrow <ChevronRight className="h-4 w-4 ml-1" />
        </Button>
      </div>

      {viewOffset !== 0 && (
        <div className={`rounded-lg px-4 py-2 text-sm font-medium ${viewOffset < 0 ? 'bg-yellow-50 text-yellow-800 border border-yellow-200' : 'bg-blue-50 text-blue-800 border border-blue-200'}`}>
          Viewing {formatPKT(viewDateStr)} — click <button className="underline font-semibold" onClick={() => setViewOffset(0)}>Today</button> to return.
        </div>
      )}

      {isBeforeStart && (
        <Card><CardContent className="py-8 text-center text-gray-500">Plan not started yet.</CardContent></Card>
      )}
      {isAfterEnd && (
        <Card><CardContent className="py-8 text-center text-emerald-700 font-semibold text-lg">You have completed the 12-week plan!</CardContent></Card>
      )}

      {!isBeforeStart && !isAfterEnd && currentWeek && (
        <>
          {/* Week context card */}
          <div className="rounded-xl p-5 text-white" style={{ backgroundColor: phaseColor }}>
            <div className="flex items-center justify-between mb-1">
              <span className="text-sm font-medium opacity-80">Week {currentWeek.week} of 12 · {currentWeek.phase}</span>
              <span className="text-sm font-medium opacity-80">Day {dayIndex + 1} of 7</span>
            </div>
            <h2 className="text-xl font-bold">{currentWeek.title}</h2>
            <p className="text-sm mt-1 opacity-90">{currentWeek.goal}</p>
          </div>

          {/* Tasks */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Today's Tasks</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {currentDayTasks.map((task, i) => {
                const { text, tags } = parseTask(task)
                return (
                  <div key={i} className="flex items-start gap-3">
                    <Checkbox
                      id={`task-${i}`}
                      checked={localChecked.has(i)}
                      onCheckedChange={() => toggleTask(i)}
                      className="mt-0.5"
                    />
                    <label htmlFor={`task-${i}`} className={`flex-1 text-sm leading-snug cursor-pointer ${localChecked.has(i) ? 'line-through text-gray-400' : 'text-gray-800'}`}>
                      {text}
                    </label>
                    <div className="flex gap-1 flex-shrink-0">
                      {tags.map(tag => <ExpertBadge key={tag} tag={tag} />)}
                    </div>
                  </div>
                )
              })}
              {allDone && (
                <div className="mt-2 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-700 text-center py-3 font-semibold text-sm">
                  ✓ All done for today!
                </div>
              )}
            </CardContent>
          </Card>

          {/* Week Goals */}
          <Card>
            <CardHeader><CardTitle className="text-base">Week Goals</CardTitle></CardHeader>
            <CardContent className="space-y-2">
              {weekGoals.map((goal, i) => {
                const { text, tags } = parseTask(goal)
                return (
                  <div key={i} className="flex items-center gap-3">
                    <Checkbox
                      id={`goal-${i}`}
                      checked={localChecked.has(100 + i)}
                      onCheckedChange={() => toggleGoal(i)}
                    />
                    <label htmlFor={`goal-${i}`} className={`flex-1 text-sm cursor-pointer ${localChecked.has(100 + i) ? 'line-through text-gray-400' : 'text-gray-700'}`}>
                      {text}
                    </label>
                    <div className="flex gap-1">{tags.map(t => <ExpertBadge key={t} tag={t} />)}</div>
                  </div>
                )
              })}
            </CardContent>
          </Card>
        </>
      )}

      {/* Outreach Tracker */}
      <Card>
        <CardHeader><CardTitle className="text-base">Today's Outreach Log</CardTitle></CardHeader>
        <CardContent className="space-y-3">
          {OUTREACH_CHANNELS.map(ch => (
            <div key={ch} className="flex items-center gap-3">
              <span className="text-sm text-gray-700 w-40 shrink-0">{ch}</span>
              <Input
                type="number"
                min={0}
                value={outreach[ch]}
                onChange={e => setOutreach(prev => ({ ...prev, [ch]: parseInt(e.target.value) || 0 }))}
                className="w-20"
              />
              <Button size="sm" variant="outline" onClick={() => saveOutreach(ch, outreach[ch])}>Save</Button>
            </div>
          ))}
          <div className="pt-2 border-t border-gray-100 text-sm text-gray-600">
            <p>Total touches today: <strong>{todayTotal}</strong></p>
            <p>This week so far: <strong>{weekTotal}</strong> touches</p>
          </div>
        </CardContent>
      </Card>

      {/* Daily Note */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-base">Daily Note (optional)</CardTitle>
            <span className="text-xs text-gray-400">{noteSaving ? 'Saving...' : 'Auto-saved'}</span>
          </div>
        </CardHeader>
        <CardContent>
          <Textarea
            placeholder="Write anything about today — wins, blockers, reflections..."
            value={note}
            onChange={e => handleNoteChange(e.target.value)}
            rows={4}
          />
        </CardContent>
      </Card>
    </div>
  )
}
