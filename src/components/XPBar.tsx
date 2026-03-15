"use client"

import { getLevel, getXPProgress, getXPToNext } from '@/lib/constants'

export function XPBar({ xp }: { xp: number }) {
  const level = getLevel(xp)
  const progress = getXPProgress(xp) * 100
  const toNext = getXPToNext(xp)

  return (
    <div className="w-full">
      <div className="flex justify-end mb-2">
        <span className="text-[10px] font-bold text-text-muted tracking-wider uppercase">{toNext} XP to next</span>
      </div>
      <div className="w-full bg-border/50 rounded-full h-2 overflow-hidden flex">
        <div 
          className="bg-accent h-full rounded-full transition-all duration-1000 ease-out relative overflow-hidden"
          style={{ width: `${progress}%` }}
        >
          <div className="absolute inset-0 bg-white/20 w-1/2 -skew-x-12 -translate-x-full animate-[shimmer_2s_infinite]" />
        </div>
      </div>
    </div>
  )
}
