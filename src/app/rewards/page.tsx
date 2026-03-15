"use client"

import { useEffect, useState, useCallback } from 'react'
import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'
import { Navbar } from '@/components/Navbar'
import { RewardCard } from '@/components/RewardCard'
import { Profile, Reward } from '@/lib/types'
import { Plus } from 'lucide-react'

export default function RewardsPage() {
  const [profile, setProfile] = useState<Profile | null>(null)
  const [rewards, setRewards] = useState<Reward[]>([])
  const [inventory, setInventory] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  
  const [showAdd, setShowAdd] = useState(false)
  const [newTitle, setNewTitle] = useState('')
  const [newCost, setNewCost] = useState('100')
  const [newEmoji, setNewEmoji] = useState('🎁')
  const [adding, setAdding] = useState(false)

  const supabase = createClient()
  const router = useRouter()

  const fetchData = useCallback(async () => {
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) {
      router.push('/')
      return
    }

    const { data: profile } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', user.id)
      .single()

    const { data: rewards } = await supabase
      .from('rewards')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false })

    const { data: redemptions } = await supabase
      .from('redemptions')
      .select('id, redeemed_at, rewards(*)')
      .eq('user_id', user.id)
      .order('redeemed_at', { ascending: false })

    if (profile) setProfile(profile)
    if (rewards) setRewards(rewards)
    if (redemptions) setInventory(redemptions)
    setLoading(false)
  }, [supabase, router])

  useEffect(() => {
    fetchData()
  }, [fetchData])

  const handleBuy = async (reward: Reward) => {
    if (!profile || profile.coins < reward.coin_cost) return

    const newCoins = profile.coins - reward.coin_cost

    await supabase
      .from('profiles')
      .update({ coins: newCoins })
      .eq('id', profile.id)

    await supabase
      .from('redemptions')
      .insert([{ user_id: profile.id, reward_id: reward.id }])

    fetchData()
  }

  const handleConsume = async (redemptionId: string) => {
    // Optimistic UI update
    setInventory(inventory.filter(r => r.id !== redemptionId))
    
    // Delete from DB
    await supabase
      .from('redemptions')
      .delete()
      .eq('id', redemptionId)
  }

  const handleAddReward = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!profile || !newTitle.trim()) return
    setAdding(true)

    const { data, error } = await supabase
      .from('rewards')
      .insert([{
        user_id: profile.id,
        title: newTitle,
        coin_cost: parseInt(newCost) || 100,
        emoji: newEmoji || '🎁'
      }])
      .select()
      .single()

    if (data) {
      setRewards([data, ...rewards])
      setShowAdd(false)
      setNewTitle('')
      setNewCost('100')
      setNewEmoji('🎁')
    }
    setAdding(false)
  }

  return (
    <div className="min-h-screen bg-bg flex font-sans">
      <Navbar />
      
      <main className="flex-1 md:pl-[260px] flex flex-col min-h-screen pt-[60px] md:pt-0">
        
        {/* Horizontal Navigation Tabs */}
        <div className="bg-surface border-b border-border/50 px-6 md:px-10 pt-8 flex gap-8 items-end justify-between">
           <div className="flex gap-8">
             <button 
               className="pb-4 text-[13px] font-bold border-b-[3px] border-gold text-text-primary transition-colors flex items-center gap-2"
             >
               Rewards Catalog
             </button>
           </div>
           
           {!loading && profile && (
             <div className="pb-4 flex items-center gap-2">
               <span className="text-xs font-bold text-text-muted uppercase tracking-wider">Treasury:</span>
               <span className="text-gold text-sm font-black flex items-center gap-1">
                 {profile.coins} <span className="text-lg">🪙</span>
               </span>
             </div>
           )}
        </div>

        <div className="flex-1 p-6 md:p-10 max-w-6xl w-full mx-auto relative">
          
          {loading ? (
             <div className="space-y-8 fade-in">
               <div className="h-8 bg-border/20 rounded-lg w-1/4 mb-6 relative overflow-hidden"><div className="absolute inset-0 -translate-x-full animate-[shimmer_1.5s_infinite] bg-gradient-to-r from-transparent via-border/10 to-transparent skew-x-12" /></div>
               <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                 {[1,2,3,4,5,6,7,8].map(i => (
                   <div key={i} className="bg-surface/50 border border-border/40 rounded-2xl p-6 flex flex-col items-center gap-5 relative overflow-hidden h-52">
                     <div className="w-16 h-16 rounded-full bg-border/20"></div>
                     <div className="h-4 bg-border/20 w-3/4 rounded"></div>
                     <div className="mt-auto h-10 bg-border/10 w-full rounded-lg"></div>
                     <div className="absolute inset-0 -translate-x-full animate-[shimmer_1.5s_infinite] bg-gradient-to-r from-transparent via-border/10 to-transparent skew-x-12" />
                   </div>
                 ))}
               </div>
             </div>
          ) : !profile ? null : (
            <div className="space-y-6 fade-in">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-bold uppercase tracking-wider text-text-muted">Available Rewards</h2>
                <button 
                  onClick={() => setShowAdd(!showAdd)}
                  className="bg-surface border border-border/60 hover:border-accent text-text-primary px-4 py-2 rounded-lg text-xs font-bold transition-all flex items-center gap-2 shadow-sm"
                >
                  <Plus size={16} /> Add Custom Reward
                </button>
              </div>

              {showAdd && (
                <form onSubmit={handleAddReward} className="bg-surface border border-border/60 rounded-xl p-4 shadow-[0_2px_15px_-5px_rgba(0,0,0,0.05)] flex flex-col md:flex-row gap-3 items-center fade-in">
                  <input
                    type="text"
                    value={newEmoji}
                    onChange={(e) => setNewEmoji(e.target.value)}
                    className="w-14 bg-bg border border-border/60 rounded-lg text-center text-2xl py-2 focus:outline-none focus:border-accent transition-colors"
                    maxLength={2}
                  />
                  <input
                    type="text"
                    placeholder="E.g. Watch an episode of Anime"
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    className="flex-1 w-full bg-bg border border-border/60 rounded-lg px-4 py-3 focus:outline-none focus:border-accent text-sm font-medium transition-colors placeholder:text-text-muted/50"
                  />
                  <div className="flex gap-2 w-full md:w-auto">
                    <div className="flex items-center gap-2 bg-bg border border-border/60 rounded-lg px-3 py-2 focus-within:border-accent w-full md:w-32 transition-colors">
                      <span className="text-gold text-lg">🪙</span>
                      <input
                        type="number"
                        placeholder="Cost"
                        value={newCost}
                        onChange={(e) => setNewCost(e.target.value)}
                        className="w-full bg-transparent outline-none text-right font-bold text-sm"
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={adding || !newTitle.trim()}
                      className="bg-text-primary hover:opacity-90 text-bg text-xs font-bold px-6 py-2 rounded-lg transition-transform hover:scale-[1.02] disabled:opacity-50 shadow-sm shrink-0"
                    >
                      Save
                    </button>
                  </div>
                </form>
              )}

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {rewards.map(reward => (
                  <RewardCard 
                    key={reward.id} 
                    reward={reward} 
                    canAfford={profile.coins >= reward.coin_cost} 
                    onBuy={handleBuy} 
                  />
                ))}
              </div>

              {rewards.length === 0 && !showAdd && (
                <div className="text-center p-12 bg-surface/50 border border-border/50 border-dashed rounded-xl text-text-muted text-sm font-medium">
                  Your shop is empty. Add a custom reward to motivate yourself! ✨
                </div>
              )}
              
              {/* Inventory Section */}
              {inventory.length > 0 && (
                <div className="mt-16 space-y-6 fade-in pt-8 border-t border-border/30">
                  <div className="flex items-center justify-between">
                    <h2 className="text-sm font-bold uppercase tracking-wider text-text-muted">Your Inventory</h2>
                  </div>
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                    {inventory.map((item) => {
                      const rewardInfo = item.rewards || {};
                      return (
                        <div key={item.id} className="bg-surface/40 border border-border/50 hover:border-accent/40 rounded-2xl p-5 flex flex-col items-center text-center gap-3 relative group transition-all">
                           <div className="text-4xl drop-shadow-md">{rewardInfo.emoji || '🎁'}</div>
                           <div className="text-sm font-bold text-text-primary leading-tight mt-1">{rewardInfo.title || 'Unknown Reward'}</div>
                           <button 
                             onClick={() => handleConsume(item.id)}
                             className="mt-2 text-xs font-bold bg-text-primary text-bg hover:opacity-90 px-4 py-2.5 rounded-lg transition-transform hover:scale-[1.02] w-full shadow-sm"
                           >
                             Redeem Now
                           </button>
                        </div>
                      )
                    })}
                  </div>
                </div>
              )}
            </div>
          )}

        </div>
      </main>
    </div>
  )
}
