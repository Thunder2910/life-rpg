"use client"

import { Flame, Star, Coins } from 'lucide-react'

export function StatsGrid({ 
  xp, 
  coins, 
  streak, 
  completedToday,
}: { 
  xp: number, 
  coins: number, 
  streak: number, 
  completedToday: number,
}) {
  return (
    <div className="grid md:grid-cols-3 gap-4 md:gap-6 mb-8">
      {/* Box 1 */}
      <div className="bg-surface border border-border/60 rounded-xl p-6 md:p-7 shadow-[0_2px_10px_-4px_rgba(0,0,0,0.05)] flex items-center md:items-start gap-5 transition-transform hover:-translate-y-1">
        <div className="p-3 bg-accent/10 border border-accent/20 text-accent rounded-lg shrink-0">
          <Star size={24} />
        </div>
        <div>
          <h3 className="font-bold text-text-primary text-[15px] mb-1">Experience ({xp})</h3>
          <p className="text-xs text-text-muted leading-relaxed">
            Level up by crushing tasks.
          </p>
        </div>
      </div>
      
      {/* Box 2 */}
      <div className="bg-surface border border-border/60 rounded-xl p-6 md:p-7 shadow-[0_2px_10px_-4px_rgba(0,0,0,0.05)] flex items-center md:items-start gap-5 transition-transform hover:-translate-y-1">
        <div className="p-3 bg-gold/10 border border-gold/20 text-gold rounded-lg shrink-0">
          <Coins size={24} />
        </div>
        <div>
          <h3 className="font-bold text-text-primary text-[15px] mb-1">Reward Coins ({coins})</h3>
          <p className="text-xs text-text-muted leading-relaxed">
            Spend wealth in your shop.
          </p>
        </div>
      </div>

      {/* Box 3 */}
      <div className="bg-surface border border-border/60 rounded-xl p-6 md:p-7 shadow-[0_2px_10px_-4px_rgba(0,0,0,0.05)] flex items-center md:items-start gap-5 transition-transform hover:-translate-y-1 relative overflow-hidden">
        <div className="p-3 bg-streak/10 border border-streak/20 text-streak rounded-lg shrink-0 relative z-10">
          <Flame size={24} />
        </div>
        <div className="relative z-10">
          <h3 className="font-bold text-text-primary text-[15px] mb-1">Streak ({streak} Days)</h3>
          <p className="text-xs text-text-muted leading-relaxed">
            Keep the fire burning daily.
          </p>
        </div>
        {streak > 2 && (
          <Flame size={120} className="absolute -right-8 -bottom-10 text-streak/5 z-0" strokeWidth={1} />
        )}
      </div>
    </div>
  )
}
