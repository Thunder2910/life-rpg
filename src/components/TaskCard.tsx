"use client"

import { useState } from 'react'
import { Check } from 'lucide-react'
import { Task } from '@/lib/types'

export function TaskCard({ task, onComplete }: { task: Task, onComplete: (task: Task) => Promise<void> }) {
  const [completing, setCompleting] = useState(false)

  const handleComplete = async () => {
    setCompleting(true)
    setTimeout(() => {
      onComplete(task)
    }, 450)
  }

  const dateStr = new Date(task.created_at).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })

  if (task.completed) {
    return (
      <div className="flex items-center justify-between py-4 px-5 bg-bg/50 border-b border-border/50 opacity-60 hover:opacity-100 transition-opacity group text-sm">
        {/* Title Column */}
        <div className="flex items-center gap-4 flex-[2] min-w-0 pr-4">
          <div className="w-6 h-6 rounded-full bg-success/20 flex items-center justify-center text-success flex-shrink-0">
            <Check size={14} strokeWidth={3} />
          </div>
          <div className="flex flex-col min-w-0">
            <span className="font-semibold text-text-muted line-through truncate">{task.title}</span>
            <span className="text-[11px] text-text-muted mt-0.5 truncate">by you</span>
          </div>
        </div>
        
        {/* Status Column */}
        <div className="flex-1 hidden sm:flex items-center">
          <span className="px-2.5 py-1 rounded-full bg-border/50 text-text-muted text-[11px] font-bold uppercase tracking-wide">
            Completed
          </span>
        </div>

        {/* Rewards Column */}
        <div className="flex-1 hidden md:flex items-center gap-2">
          <div className="flex -space-x-1.5">
             <div className="w-6 h-6 rounded-full bg-accent/20 border border-bg flex items-center justify-center text-[10px] font-bold text-accent z-10">XP</div>
             <div className="w-6 h-6 rounded-full bg-gold/20 border border-bg flex items-center justify-center text-[10px] font-bold text-gold z-0">🪙</div>
          </div>
          <span className="text-[11px] font-medium text-text-muted">Earned</span>
        </div>

        {/* Date Column */}
        <div className="flex-[0.5] text-right text-text-muted text-[11px] font-medium whitespace-nowrap">
          {new Date(task.completed_at!).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
        </div>
      </div>
    )
  }

  return (
    <div className={`flex items-center justify-between py-4 px-5 bg-surface border-b border-border/60 hover:bg-bg/50 transition-colors group text-sm ${completing ? 'task-complete' : ''}`}>
      {/* Title Column */}
      <div className="flex items-center gap-4 flex-[2] min-w-0 pr-4">
        <button
          onClick={handleComplete}
          disabled={completing}
          className="w-6 h-6 rounded-full border-[1.5px] border-text-muted/30 hover:border-success hover:bg-success/10 flex items-center justify-center transition-all cursor-pointer flex-shrink-0"
        >
          <Check size={14} strokeWidth={3} className="text-transparent group-hover:text-success transition-colors" />
        </button>
        <div className="flex flex-col min-w-0">
          <span className="font-semibold text-text-primary truncate">{task.title}</span>
          <span className="text-[11px] text-text-muted mt-0.5 truncate">by you</span>
        </div>
      </div>

      {/* Status Column */}
      <div className="flex-1 hidden sm:flex items-center">
        <span className="px-2.5 py-1 rounded-full bg-streak/10 text-streak text-[11px] font-bold uppercase tracking-wide flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-streak animate-pulse" />
          Active
        </span>
      </div>

      {/* Rewards Column */}
      <div className="flex-1 hidden md:flex flex-wrap items-center gap-2">
        <div className="flex -space-x-1.5">
           <div className="w-6 h-6 rounded-full bg-accent/20 border border-surface flex items-center justify-center text-[10px] font-bold text-accent z-10">XP</div>
           <div className="w-6 h-6 rounded-full bg-gold/20 border border-surface flex items-center justify-center text-[10px] font-bold text-gold z-0">🪙</div>
        </div>
        <span className="text-[11px] font-semibold text-text-muted">
          +{task.xp_reward} <span className="text-border mx-0.5">|</span> +{task.coin_reward}
        </span>
      </div>

      {/* Date Column */}
      <div className="flex-[0.5] text-right text-text-muted text-[11px] font-medium whitespace-nowrap">
        {dateStr}
      </div>
    </div>
  )
}
