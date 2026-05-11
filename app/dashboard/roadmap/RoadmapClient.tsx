'use client'

import { useState } from 'react'
import { PlanWeek } from '@/lib/plan-data'
import { parseTask, ExpertBadge } from '@/components/ExpertBadge'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { CheckCircle2, Circle, ChevronDown, ChevronUp } from 'lucide-react'

interface Props {
  planWeeks: PlanWeek[]
  completions: { week_index: number; day_index: number; task_index: number }[]
  currentWeekIndex: number
}

export default function RoadmapClient({ planWeeks, completions, currentWeekIndex }: Props) {
  const [expanded, setExpanded] = useState<number | null>(currentWeekIndex)

  function getWeekCompletion(weekIndex: number) {
    const week = planWeeks[weekIndex]
    if (!week) return 0
    const total = week.days.reduce((a, d) => a + d.length, 0)
    if (total === 0) return 0
    const done = completions.filter(c => c.week_index === weekIndex && c.task_index < 100).length
    return Math.round((done / total) * 100)
  }

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold text-gray-900">12-Week Roadmap</h1>
      <div className="grid grid-cols-1 gap-4">
        {planWeeks.map((week, wi) => {
          const pct = getWeekCompletion(wi)
          const isCurrent = wi === currentWeekIndex
          const isPast = wi < currentWeekIndex
          const isOpen = expanded === wi

          return (
            <Card
              key={wi}
              className={`transition-shadow cursor-pointer ${isCurrent ? 'ring-2 ring-indigo-500 shadow-md' : 'hover:shadow-sm'}`}
              onClick={() => setExpanded(isOpen ? null : wi)}
            >
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    {isPast && pct === 100 ? (
                      <CheckCircle2 className="h-5 w-5 text-emerald-500 shrink-0" />
                    ) : isPast ? (
                      <Circle className="h-5 w-5 text-amber-400 shrink-0" />
                    ) : (
                      <Circle className="h-5 w-5 text-gray-300 shrink-0" />
                    )}
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-semibold text-sm text-gray-900">Week {week.week}</span>
                        <Badge style={{ backgroundColor: week.color }} className="text-white text-xs">{week.short}</Badge>
                        {isCurrent && <Badge className="bg-indigo-600 text-white text-xs">Current</Badge>}
                      </div>
                      <p className="text-sm text-gray-700 font-medium mt-0.5">{week.title}</p>
                      <p className="text-xs text-gray-500 mt-0.5">{week.goal}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <div className="text-right">
                      <span className="text-sm font-semibold text-gray-700">{pct}%</span>
                      <div className="w-24 h-1.5 bg-gray-200 rounded-full mt-1">
                        <div className="h-full rounded-full bg-indigo-500 transition-all" style={{ width: `${pct}%` }} />
                      </div>
                    </div>
                    {isOpen ? <ChevronUp className="h-4 w-4 text-gray-400" /> : <ChevronDown className="h-4 w-4 text-gray-400" />}
                  </div>
                </div>
              </CardHeader>

              {isOpen && (
                <CardContent className="pt-0">
                  <div className="space-y-4 border-t border-gray-100 pt-4">
                    <div>
                      <p className="text-xs font-semibold text-gray-500 uppercase mb-2">Week Goals</p>
                      <ul className="space-y-1">
                        {week.goals.map((g, gi) => {
                          const done = completions.some(c => c.week_index === wi && c.task_index === 100 + gi)
                          const { text, tags } = parseTask(g)
                          return (
                            <li key={gi} className={`text-sm flex items-center gap-2 ${done ? 'line-through text-gray-400' : 'text-gray-700'}`}>
                              {done ? <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" /> : <Circle className="h-3.5 w-3.5 text-gray-300" />}
                              {text}
                              {tags.map(t => <ExpertBadge key={t} tag={t} />)}
                            </li>
                          )
                        })}
                      </ul>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-7 gap-3">
                      {week.days.map((dayTasks, di) => (
                        <div key={di} className="bg-gray-50 rounded-lg p-3">
                          <p className="text-xs font-semibold text-gray-500 mb-2">Day {di + 1}</p>
                          <ul className="space-y-1">
                            {dayTasks.map((task, ti) => {
                              const done = completions.some(c => c.week_index === wi && c.day_index === di && c.task_index === ti)
                              const { text, tags } = parseTask(task)
                              return (
                                <li key={ti} className={`text-xs leading-snug flex items-start gap-1 ${done ? 'line-through text-gray-400' : 'text-gray-700'}`}>
                                  <span className="mt-0.5">{done ? '✓' : '·'}</span>
                                  <span>{text} {tags.map(t => <ExpertBadge key={t} tag={t} />)}</span>
                                </li>
                              )
                            })}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              )}
            </Card>
          )
        })}
      </div>
    </div>
  )
}
