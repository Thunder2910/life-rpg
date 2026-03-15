"use client"

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { AvatarPicker } from '@/components/AvatarPicker'

const SUGGESTED_REWARDS = [
  { title: "Watch 1 episode of show", coin_cost: 50, emoji: "📺" },
  { title: "Play video game (1 hr)", coin_cost: 100, emoji: "🎮" },
  { title: "Eat a sweet treat", coin_cost: 30, emoji: "🍪" },
]

export default function Onboarding() {
  const [step, setStep] = useState(1)
  const [displayName, setDisplayName] = useState('')
  const [avatar, setAvatar] = useState('knight')
  const [selectedSuggestions, setSelectedSuggestions] = useState<number[]>([0, 1])
  const [customReward, setCustomReward] = useState({ title: '', cost: '100', emoji: '🎁' })
  const [loading, setLoading] = useState(false)
  
  const router = useRouter()
  const supabase = createClient()
  const [userId, setUserId] = useState<string | null>(null)

  useEffect(() => {
    supabase.auth.getUser().then(({ data }: any) => {
      if (data?.user) setUserId(data.user.id)
    })
  }, [supabase])

  const handleFinish = async () => {
    if (!userId) return
    setLoading(true)

    // Insert profile
    const { error: profileError } = await supabase.from('profiles').insert([
      {
        id: userId,
        display_name: displayName,
        avatar,
        last_active_date: new Date().toLocaleDateString('en-IN', { timeZone: 'Asia/Kolkata' }).split('/').reverse().join('-')
      }
    ])

    if (profileError) {
      console.error(profileError)
      setLoading(false)
      return
    }

    // Insert rewards
    const rewardsToInsert = selectedSuggestions.map(idx => ({
      user_id: userId,
      title: SUGGESTED_REWARDS[idx].title,
      coin_cost: SUGGESTED_REWARDS[idx].coin_cost,
      emoji: SUGGESTED_REWARDS[idx].emoji,
    }))

    if (customReward.title) {
      rewardsToInsert.push({
        user_id: userId,
        title: customReward.title,
        coin_cost: parseInt(customReward.cost) || 100,
        emoji: customReward.emoji,
      })
    }

    if (rewardsToInsert.length > 0) {
      await supabase.from('rewards').insert(rewardsToInsert)
    }

    router.push('/dashboard')
    router.refresh()
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4 fade-in">
      <div className="w-full max-w-2xl bg-surface border border-border rounded-2xl p-8 card-glow">
        <div className="mb-8">
          <div className="flex justify-between text-sm text-text-muted mb-2 font-medium">
            <span>Step {step} of 3</span>
            <span>{Math.round((step / 3) * 100)}%</span>
          </div>
          <div className="w-full bg-bg border border-border rounded-full h-3 p-0.5 overflow-hidden">
            <div 
              className="bg-accent h-full rounded-full transition-all duration-500 ease-out"
              style={{ width: `${(step / 3) * 100}%` }}
            />
          </div>
        </div>

        {step === 1 && (
          <div className="space-y-6 fade-in">
            <div className="text-center">
              <h2 className="text-3xl font-bold mb-2">What should we call you?</h2>
              <p className="text-text-muted">This is your hero name across the realm.</p>
            </div>
            <input
              type="text"
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              placeholder="e.g. Hero123"
              className="w-full bg-bg border-2 border-border rounded-xl px-4 py-4 focus:outline-none focus:border-accent text-center text-xl font-medium transition-colors"
              autoFocus
            />
            <button
              onClick={() => setStep(2)}
              disabled={!displayName.trim()}
              className="w-full bg-accent hover:bg-accent/90 text-white font-bold py-4 rounded-xl transition-colors disabled:opacity-50 text-lg shadow-lg shadow-accent/20"
            >
              Continue
            </button>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-8 fade-in">
            <div className="text-center">
              <h2 className="text-3xl font-bold mb-2">Choose your Avatar</h2>
              <p className="text-text-muted">Select a class for your character.</p>
            </div>
            
            <AvatarPicker selected={avatar} onSelect={setAvatar} />

            <div className="flex gap-4">
              <button
                onClick={() => setStep(1)}
                className="w-1/3 bg-bg border border-border hover:bg-border/80 text-text-primary font-bold py-4 rounded-xl transition-colors"
              >
                Back
              </button>
              <button
                onClick={() => setStep(3)}
                className="w-2/3 bg-accent hover:bg-accent/90 text-white font-bold py-4 rounded-xl transition-colors shadow-lg shadow-accent/20"
              >
                Continue
              </button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-8 fade-in">
            <div className="text-center">
              <h2 className="text-3xl font-bold mb-2">Setup First Rewards</h2>
              <p className="text-text-muted">What will you buy with your hard-earned coins?</p>
            </div>

            <div className="space-y-3">
              <p className="text-sm font-bold text-text-muted uppercase tracking-wider">Suggested (Select any)</p>
              {SUGGESTED_REWARDS.map((reward, i) => (
                <div 
                  key={i}
                  onClick={() => {
                    if (selectedSuggestions.includes(i)) {
                      setSelectedSuggestions(prev => prev.filter(idx => idx !== i))
                    } else {
                      setSelectedSuggestions(prev => [...prev, i])
                    }
                  }}
                  className={`p-4 rounded-xl border-2 cursor-pointer flex items-center justify-between transition-all ${
                    selectedSuggestions.includes(i) ? 'border-accent bg-accent/5' : 'border-border bg-bg hover:border-border/80'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <span className="text-3xl">{reward.emoji}</span>
                    <span className="font-semibold text-lg">{reward.title}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gold font-bold text-lg bg-gold/10 px-3 py-1 rounded-lg">
                    <span>🪙</span> {reward.coin_cost}
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-6 border-t border-border space-y-4">
              <p className="text-sm font-bold text-text-muted uppercase tracking-wider">Add a Custom Reward</p>
              <div className="flex gap-3">
                <input
                  type="text"
                  value={customReward.emoji}
                  onChange={(e) => setCustomReward({...customReward, emoji: e.target.value})}
                  className="w-16 bg-bg border-2 border-border rounded-xl text-center text-xl focus:outline-none focus:border-accent"
                  maxLength={2}
                />
                <input
                  type="text"
                  placeholder="Custom reward title..."
                  value={customReward.title}
                  onChange={(e) => setCustomReward({...customReward, title: e.target.value})}
                  className="flex-1 bg-bg border-2 border-border rounded-xl px-4 py-3 focus:outline-none focus:border-accent font-medium"
                />
                <div className="relative">
                  <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
                    🪙
                  </div>
                  <input
                    type="number"
                    placeholder="Cost"
                    value={customReward.cost}
                    onChange={(e) => setCustomReward({...customReward, cost: e.target.value})}
                    className="w-28 pl-9 pr-3 py-3 bg-bg border-2 border-border rounded-xl focus:outline-none focus:border-accent font-bold"
                  />
                </div>
              </div>
            </div>

            <div className="flex gap-4 pt-4">
              <button
                onClick={() => setStep(2)}
                className="w-1/3 bg-bg border border-border hover:bg-border/80 text-text-primary font-bold py-4 rounded-xl transition-colors"
                disabled={loading}
              >
                Back
              </button>
              <button
                onClick={handleFinish}
                disabled={loading || (!customReward.title && selectedSuggestions.length === 0)}
                className="w-2/3 bg-accent hover:bg-accent/90 text-white font-bold py-4 rounded-xl transition-colors disabled:opacity-50 relative overflow-hidden group shadow-lg shadow-accent/20"
              >
                {loading ? 'Setting up...' : 'Finish Setup'}
                <div className="absolute inset-0 bg-white/20 w-1/2 -skew-x-12 -translate-x-full group-hover:animate-shimmer hidden group-hover:block" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
