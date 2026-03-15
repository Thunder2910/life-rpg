"use client"

import { useState } from 'react'
import { Plus } from 'lucide-react'
import { CATEGORIES } from '@/lib/constants'

export function QuickAddTask({ onAdd }: { onAdd: (task: any) => Promise<void> }) {
  const [title, setTitle] = useState('')
  const [category, setCategory] = useState(CATEGORIES[0])
  const [xp, setXp] = useState('10')
  const [coins, setCoins] = useState('5')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!title.trim()) return
    setLoading(true)
    await onAdd({
      title,
      category,
      xp_reward: parseInt(xp) || 10,
      coin_reward: parseInt(coins) || 5,
    })
    setTitle('')
    setLoading(false)
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3">
      <input
        type="text"
        placeholder="What quest needs doing?"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="w-full bg-bg border border-border/60 rounded-lg px-4 py-3 focus:outline-none focus:border-accent text-sm font-medium transition-colors placeholder:text-text-muted/50"
      />
      
      <div className="flex flex-col gap-3">
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="w-full bg-bg border border-border/60 rounded-lg px-3 py-2.5 text-xs font-semibold focus:outline-none focus:border-accent text-text-primary appearance-none cursor-pointer"
          style={{ backgroundImage: 'url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 24 24\' fill=\'none\' stroke=\'currentColor\' stroke-width=\'2\' stroke-linecap=\'round\' stroke-linejoin=\'round\'%3e%3cpolyline points=\'6 9 12 15 18 9\'%3e%3c/polyline%3e%3c/svg%3e")', backgroundRepeat: 'no-repeat', backgroundPosition: 'right 0.75rem center', backgroundSize: '1em' }}
        >
          {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
        
        <div className="flex gap-2 w-full">
          <div className="flex-1 flex items-center justify-between bg-bg/50 border border-border/60 rounded-lg px-2.5 py-2 focus-within:border-accent focus-within:bg-bg transition-colors">
            <span className="text-accent text-[10px] font-bold uppercase tracking-wider shrink-0 mr-2">XP</span>
            <input
              type="number"
              value={xp}
              onChange={(e) => setXp(e.target.value)}
              className="w-full min-w-0 bg-transparent outline-none text-right font-bold text-xs"
            />
          </div>
          <div className="flex-1 flex items-center justify-between bg-bg/50 border border-border/60 rounded-lg px-2.5 py-2 focus-within:border-accent focus-within:bg-bg transition-colors">
            <span className="text-gold text-[10px] shrink-0 mr-2">🪙</span>
            <input
              type="number"
              value={coins}
              onChange={(e) => setCoins(e.target.value)}
              className="w-full min-w-0 bg-transparent outline-none text-right font-bold text-xs"
            />
          </div>
        </div>
      </div>

      <button
        type="submit"
        disabled={loading || !title.trim()}
        className="w-full mt-1 bg-text-primary text-bg hover:opacity-90 py-2.5 rounded-lg transition-all disabled:opacity-50 text-xs font-bold shadow-sm"
      >
        {loading ? 'Adding...' : 'Add Quest'}
      </button>
    </form>
  )
}
