"use client"

import { useState } from 'react'
import { Reward } from '@/lib/types'

export function RewardCard({ reward, onBuy, canAfford }: { reward: Reward, onBuy: (reward: Reward) => Promise<void>, canAfford: boolean }) {
  const [buying, setBuying] = useState(false)

  const handleBuy = async () => {
    if (!canAfford) return
    setBuying(true)
    await onBuy(reward)
    setTimeout(() => {
      setBuying(false)
    }, 500)
  }

  return (
    <div className={`bg-surface border rounded-2xl p-6 flex flex-col items-center gap-5 text-center transition-all duration-300 shadow-sm group ${
      canAfford ? 'border-border/60 hover:border-accent/40 hover:shadow-lg hover:-translate-y-1' : 'border-border/30 opacity-70'
    }`}>
      <div className="text-6xl md:text-7xl group-hover:scale-125 group-hover:-rotate-3 transition-transform duration-500 mb-3">{reward.emoji}</div>
      <h3 className="font-bold text-lg leading-snug text-text-primary group-hover:text-accent transition-colors">{reward.title}</h3>
      <button
        onClick={handleBuy}
        disabled={!canAfford || buying}
        className={`w-full py-3 rounded-lg text-sm font-bold flex items-center justify-center gap-2 transition-all mt-auto ${
          buying ? 'bg-gold text-white shadow-sm' : 
          canAfford ? 'bg-bg border border-border/60 hover:bg-gold/10 hover:border-gold/30 hover:text-gold text-text-primary shadow-sm group-hover:bg-gold group-hover:text-white group-hover:border-gold' : 'bg-bg/50 border border-border/40 text-text-muted cursor-not-allowed'
        }`}
      >
        <span>🪙</span> {reward.coin_cost}
      </button>
    </div>
  )
}
