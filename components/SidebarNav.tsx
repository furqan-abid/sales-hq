'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  CalendarCheck, Map, FolderOpen, Users2, Sparkles, BrainCircuit, BookOpen,
} from 'lucide-react'
import { cn } from '@/lib/utils'

const NAV = [
  { href: '/dashboard/today',      label: 'Today',       icon: CalendarCheck },
  { href: '/dashboard/roadmap',    label: 'Roadmap',     icon: Map },
  { href: '/dashboard/projects',   label: 'Projects',    icon: FolderOpen },
  { href: '/dashboard/pipeline',   label: 'Pipeline',    icon: Users2 },
  { href: '/dashboard/offers',     label: 'Offers',      icon: Sparkles },
  { href: '/dashboard/coach',      label: 'AI Coach',    icon: BrainCircuit },
  { href: '/dashboard/frameworks', label: 'Frameworks',  icon: BookOpen },
]

export default function SidebarNav() {
  const pathname = usePathname()

  return (
    <aside className="w-60 bg-white border-r border-gray-200 flex flex-col shrink-0">
      <div className="px-4 py-5 border-b border-gray-200">
        <span className="text-indigo-600 font-bold text-sm leading-tight">
          Sales & Marketing HQ
        </span>
      </div>
      <nav className="flex-1 py-4 space-y-1 px-2">
        {NAV.map(({ href, label, icon: Icon }) => {
          const active = pathname === href
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                'flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors',
                active
                  ? 'bg-indigo-600 text-white'
                  : 'text-gray-600 hover:bg-gray-100'
              )}
            >
              <Icon className="h-4 w-4 shrink-0" />
              {label}
            </Link>
          )
        })}
      </nav>
    </aside>
  )
}
