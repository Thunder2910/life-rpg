"use client"

import { useEffect, useState, useCallback } from 'react'
import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'
import { Navbar } from '@/components/Navbar'
import { Profile } from '@/lib/types'
import { AVATARS } from '@/lib/constants'
import { XPBar } from '@/components/XPBar'
import { StatsGrid } from '@/components/StatsGrid'

export default function ProfilePage() {
  const [profile, setProfile] = useState<Profile | null>(null)
  const [loading, setLoading] = useState(true)
  const [completedTasks, setCompletedTasks] = useState(0)
  const [globalRank, setGlobalRank] = useState<number | null>(null)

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

    const { count } = await supabase
      .from('tasks')
      .select('*', { count: 'exact', head: true })
      .eq('user_id', user.id)
      .eq('completed', true)

    // Calculate Global Rank
    const { data: allProfiles } = await supabase
      .from('profiles')
      .select('id')
      .order('total_xp', { ascending: false })
      .order('current_streak', { ascending: false })
    
    if (allProfiles) {
      const rankIndex = allProfiles.findIndex((p: { id: string }) => p.id === user.id)
      setGlobalRank(rankIndex !== -1 ? rankIndex + 1 : null)
    }

    if (profile) setProfile(profile)
    setCompletedTasks(count || 0)
    setLoading(false)
  }, [supabase, router])

  useEffect(() => {
    fetchData()
  }, [fetchData])

  return (
    <div className="min-h-screen bg-bg flex font-sans">
      <Navbar />
      
      <main className="flex-1 md:pl-[260px] flex flex-col min-h-screen pt-[60px] md:pt-0">
        <div className="flex-1 p-6 md:p-10 max-w-4xl w-full mx-auto">
          
          <h1 className="text-2xl font-black tracking-tight mb-8">Hero Profile</h1>

          {loading ? (
             <div className="space-y-8 fade-in">
              <div className="bg-surface/50 border border-border/40 rounded-3xl p-8 shadow-sm flex flex-col items-center gap-6 relative overflow-hidden">
                <div className="w-32 h-32 rounded-full bg-border/20"></div>
                <div className="w-full space-y-4 max-w-sm">
                  <div className="h-6 bg-border/20 rounded-lg w-3/4 mx-auto"></div>
                  <div className="h-4 bg-border/20 rounded-lg w-1/2 mx-auto"></div>
                  <div className="h-20 bg-border/10 rounded-2xl w-full"></div>
                </div>
                <div className="absolute inset-0 -translate-x-full animate-[shimmer_1.5s_infinite] bg-gradient-to-r from-transparent via-border/10 to-transparent skew-x-12" />
              </div>
             </div>
          ) : !profile ? null : (
            <div className="space-y-8 fade-in">
              
              {/* Profile Card */}
              <div className="bg-surface border border-border/60 rounded-3xl p-8 relative overflow-hidden shadow-[0_2px_15px_-5px_rgba(0,0,0,0.05)]">
                <div className={`absolute top-0 right-0 w-[500px] h-[500px] opacity-[0.15] ${AVATARS.find(a => a.key === profile.avatar)?.color || 'bg-accent'} blur-[100px] rounded-full translate-x-1/2 -translate-y-1/2 pointer-events-none`}></div>
                
                <div className="relative z-10 flex flex-col md:flex-row gap-10 items-center md:items-start text-center md:text-left">
                  
                  {/* Avatar Section */}
                  <div className="flex flex-col items-center gap-4 shrink-0">
                    <div className="relative">
                      <div className="w-36 h-36 bg-surface border-[6px] border-bg shadow-xl rounded-full flex items-center justify-center text-7xl relative z-10 z-10 ring-1 ring-border/50">
                        {AVATARS.find(a => a.key === profile.avatar)?.emoji || '🦸‍♂️'}
                      </div>
                      
                      {/* Global Rank Badge */}
                      {globalRank && (
                        <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-surface border-2 border-accent text-accent px-4 py-1.5 rounded-full z-20 shadow-lg whitespace-nowrap">
                          <span className="text-[10px] uppercase font-black tracking-widest mr-1 opacity-80">Rank</span>
                          <span className="font-extrabold text-sm">#{globalRank}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Info Section */}
                  <div className="flex-1 w-full space-y-6 pt-2">
                    <div>
                      <h2 className="text-4xl font-black mb-2">{profile.display_name}</h2>
                      <div className="flex items-center justify-center md:justify-start gap-3 text-sm font-medium text-text-muted">
                        <span className="bg-bg/50 px-3 py-1 rounded-full border border-border/40">
                          {AVATARS.find(a => a.key === profile.avatar)?.label || 'Hero'}
                        </span>
                        <span>•</span>
                        <span>Joined {new Date(profile.created_at).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</span>
                      </div>
                    </div>
                    
                    <div className="bg-bg/80 border border-border/50 rounded-2xl p-6 w-full shadow-inner relative overflow-hidden">
                      <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 blur-2xl rounded-full translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>
                      <div className="flex justify-between items-end mb-4">
                        <h3 className="font-bold text-sm uppercase tracking-wider text-text-muted">Rank Progression</h3>
                      </div>
                      <XPBar xp={profile.total_xp} />
                    </div>
                  </div>

                </div>
              </div>

              {/* Stats Section */}
              <div>
                <h3 className="text-xs font-bold uppercase tracking-widest text-text-muted mb-4 ml-2">Lifetime Statistics</h3>
                <StatsGrid 
                  xp={profile.total_xp}
                  coins={profile.coins}
                  streak={profile.current_streak}
                  completedToday={completedTasks}
                />
              </div>

            </div>
          )}

        </div>
      </main>
    </div>
  )
}
