"use client"

import { useEffect, useState, useCallback } from 'react'
import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'
import { AVATARS, getLevel } from '@/lib/constants'
import { Shield, Sparkles, Trophy, Navigation } from 'lucide-react'
import { Profile } from '@/lib/types'
import { Navbar } from '@/components/Navbar'

type LeaderboardMode = 'global' | 'class'

// Utility function to get avatar details
const getAvatarDetails = (avatarKey: string | null) => {
  return AVATARS.find(a => a.key === avatarKey) || AVATARS[0] // fallback to first
}

export default function LeaderboardPage() {
  const router = useRouter()
  const supabase = createClient()
  const [profiles, setProfiles] = useState<Profile[]>([])
  const [currentUserProfile, setCurrentUserProfile] = useState<Profile | null>(null)
  const [mode, setMode] = useState<LeaderboardMode>('global')
  const [loading, setLoading] = useState(true)

  const fetchData = useCallback(async () => {
    setLoading(true)
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) {
      router.push('/')
      return
    }

    // Get current user profile
    const { data: userProfile } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', user.id)
      .single()

    if (userProfile) {
      setCurrentUserProfile(userProfile)
    }

    // Determine query based on mode
    let query = supabase
      .from('profiles')
      .select('*')
      .order('total_xp', { ascending: false })
      .order('current_streak', { ascending: false })
      .limit(50)

    if (mode === 'class' && userProfile?.avatar) {
      query = query.eq('avatar', userProfile.avatar)
    }

    const { data: leaderboardData } = await query

    if (leaderboardData) {
      setProfiles(leaderboardData)
    }

    setLoading(false)
  }, [router, supabase, mode])

  useEffect(() => {
    fetchData()
  }, [fetchData])

  if (loading && !profiles.length) {
    return (
      <div className="min-h-screen bg-bg flex font-sans">
        <Navbar />
        <main className="flex-1 md:pl-[260px] flex flex-col min-h-screen overflow-x-hidden pt-[60px] md:pt-0">
          <div className="flex-1 p-6 md:p-10 max-w-4xl w-full mx-auto relative mt-10 space-y-8 fade-in">
             
             {/* Header Section Skeleton */}
             <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 bg-surface/50 border border-border/40 p-6 rounded-2xl relative overflow-hidden">
               <div className="w-full md:w-1/2 space-y-3">
                 <div className="h-8 bg-border/20 rounded-lg w-2/3 relative overflow-hidden"><div className="absolute inset-0 -translate-x-full animate-[shimmer_1.5s_infinite] bg-gradient-to-r from-transparent via-border/10 to-transparent skew-x-12" /></div>
                 <div className="h-4 bg-border/10 rounded-lg w-3/4 relative overflow-hidden"><div className="absolute inset-0 -translate-x-full animate-[shimmer_1.5s_infinite] bg-gradient-to-r from-transparent via-border/10 to-transparent skew-x-12" /></div>
               </div>
               <div className="h-10 bg-border/20 rounded-xl w-full md:w-48 relative overflow-hidden"><div className="absolute inset-0 -translate-x-full animate-[shimmer_1.5s_infinite] bg-gradient-to-r from-transparent via-border/10 to-transparent skew-x-12" /></div>
               <div className="absolute inset-0 -translate-x-full animate-[shimmer_1.5s_infinite] bg-gradient-to-r from-transparent via-border/5 to-transparent skew-x-12" />
             </div>

             {/* Podium Skeleton */}
             <div className="flex justify-center items-end gap-4 md:gap-8 pt-8 pb-4">
               {[2, 1, 3].map((rank) => {
                 const isFirst = rank === 1
                 const heightClass = isFirst ? 'h-56 md:h-64' : (rank === 2 ? 'h-48 md:h-52' : 'h-40 md:h-44')
                 return (
                   <div key={rank} className="flex flex-col items-center w-28 md:w-40 relative">
                     <div className={`mb-4 w-16 h-16 md:w-24 md:h-24 rounded-full bg-border/20 relative overflow-hidden z-10`}><div className="absolute inset-0 -translate-x-full animate-[shimmer_1.5s_infinite] bg-gradient-to-r from-transparent via-border/10 to-transparent skew-x-12" /></div>
                     <div className={`w-full rounded-t-2xl border-t-2 border-x-2 border-border/20 bg-surface/40 flex flex-col items-center justify-start pt-6 px-2 text-center overflow-hidden relative ${heightClass}`}>
                       <div className="h-4 bg-border/20 rounded-md w-3/4 mb-3" />
                       <div className="h-3 bg-border/10 rounded-md w-1/2" />
                       <div className="absolute inset-0 -translate-x-full animate-[shimmer_1.5s_infinite] bg-gradient-to-r from-transparent via-border/10 to-transparent skew-x-12" />
                     </div>
                   </div>
                 )
               })}
             </div>

             {/* List View Skeleton */}
             <div className="bg-surface/50 border border-border/40 rounded-2xl overflow-hidden relative">
                <div className="h-12 border-b border-border/40 bg-border/10" />
                <div className="divide-y divide-border/20">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <div key={i} className="flex items-center gap-4 p-4 relative overflow-hidden">
                      <div className="w-8 h-8 shrink-0 bg-border/20 rounded-full" />
                      <div className="w-8 h-8 shrink-0 bg-border/20 rounded-full" />
                      <div className="flex-1 space-y-2">
                         <div className="h-4 bg-border/20 rounded w-1/3" />
                         <div className="h-3 bg-border/10 rounded w-1/4" />
                      </div>
                      <div className="w-12 h-4 shrink-0 bg-border/20 rounded" />
                      <div className="w-16 h-4 shrink-0 bg-border/20 rounded hidden sm:block" />
                      <div className="absolute inset-0 -translate-x-full animate-[shimmer_1.5s_infinite] bg-gradient-to-r from-transparent via-border/10 to-transparent skew-x-12" />
                    </div>
                  ))}
                </div>
             </div>

          </div>
        </main>
      </div>
    )
  }

  const topThree = profiles.slice(0, 3)
  const restOfList = profiles.slice(3)

  // Top 3 Podium order: 2nd, 1st, 3rd for visual hierarchy
  const podiumOrder = []
  if (topThree[1]) podiumOrder.push({ ...topThree[1], rank: 2, pos: 'left' })
  if (topThree[0]) podiumOrder.push({ ...topThree[0], rank: 1, pos: 'center' })
  if (topThree[2]) podiumOrder.push({ ...topThree[2], rank: 3, pos: 'right' })

  return (
    <div className="min-h-screen bg-bg flex font-sans">
      <Navbar />
      
      <main className="flex-1 md:pl-[260px] flex flex-col min-h-screen overflow-x-hidden pt-[60px] md:pt-0">
        <div className="flex-1 p-6 md:p-10 max-w-4xl w-full mx-auto relative animate-fade-in z-10 pb-20">
      
      {/* Header & Tabs */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 bg-surface border border-border/60 p-6 rounded-2xl shadow-[0_2px_15px_-5px_rgba(0,0,0,0.05)] relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-accent/5 blur-3xl rounded-full translate-x-1/2 -translate-y-1/2 pointer-events-none" />
        
        <div>
          <h1 className="text-2xl md:text-3xl font-black tracking-tight mb-2">Hall of Fame</h1>
          <p className="text-text-muted text-sm font-medium">Rank up by completing quests and maintaining streaks.</p>
        </div>

        <div className="flex bg-bg/50 p-1 rounded-xl border border-border/60 relative z-10">
          <button
            onClick={() => setMode('global')}
            className={`px-6 py-2 rounded-lg text-sm font-bold transition-all ${mode === 'global' ? 'bg-surface text-accent shadow-sm' : 'text-text-muted hover:text-text-primary'}`}
          >
            Global
          </button>
          <button
            onClick={() => setMode('class')}
            className={`px-6 py-2 rounded-lg text-sm font-bold transition-all ${mode === 'class' ? 'bg-surface text-accent shadow-sm' : 'text-text-muted hover:text-text-primary'}`}
          >
            {currentUserProfile ? getAvatarDetails(currentUserProfile.avatar).label : 'Class'} Only
          </button>
        </div>
      </div>

      {/* Podium (Top 3) */}
      {topThree.length > 0 && (
        <div className="flex justify-center items-end gap-4 md:gap-8 pt-8 pb-4">
          {podiumOrder.map((player) => {
            const avatarInfo = getAvatarDetails(player.avatar)
            const isFirst = player.rank === 1
            const rankColors = {
              1: 'text-gold border-gold shadow-[0_0_20px_rgba(255,215,0,0.2)] bg-gradient-to-b from-gold/10 to-transparent',
              2: 'text-slate-400 border-slate-400/50 shadow-[0_0_15px_rgba(148,163,184,0.1)] bg-gradient-to-b from-slate-400/10 to-transparent',
              3: 'text-amber-600 border-amber-600/50 shadow-[0_0_15px_rgba(217,119,6,0.1)] bg-gradient-to-b from-amber-600/10 to-transparent',
            }[player.rank as 1 | 2 | 3]

            const heightClass = isFirst ? 'h-56 md:h-64' : (player.rank === 2 ? 'h-48 md:h-52' : 'h-40 md:h-44')
            const isCurrentUser = currentUserProfile?.id === player.id

            return (
              <div key={player.id} className={`flex flex-col items-center w-28 md:w-40 transition-transform hover:-translate-y-2 relative`}>
                {isCurrentUser && (
                  <div className="absolute -top-8 text-accent text-xs font-bold animate-bounce hidden md:block">You</div>
                )}
                
                <div className={`relative mb-4 flex items-center justify-center w-16 h-16 md:w-24 md:h-24 rounded-full border-2 ${isFirst ? 'border-gold bg-gold/10' : 'border-border bg-bg/50'} z-10`}>
                  <span className="text-3xl md:text-5xl drop-shadow-lg">{avatarInfo.emoji}</span>
                  <div className={`absolute -bottom-3 w-8 h-8 rounded-full flex items-center justify-center text-sm font-black border-2 border-surface ${player.rank === 1 ? 'bg-gold text-yellow-900 border-gold' : 'bg-bg text-text-primary'}`}>
                    {player.rank}
                  </div>
                </div>

                <div className={`w-full rounded-t-2xl border-t-2 border-x-2 flex flex-col items-center justify-start pt-6 px-2 text-center overflow-hidden ${rankColors} ${heightClass}`}>
                  <span className={`font-black truncate w-full text-text-primary ${isFirst ? 'text-lg md:text-xl' : 'text-sm md:text-base'}`}>{player.display_name}</span>
                  
                  <div className="mt-2 flex flex-col items-center gap-1">
                    <span className="text-xs font-bold text-text-muted">Lvl {getLevel(player.total_xp)}</span>
                    <span className="font-mono text-xs md:text-sm font-black text-accent">{player.total_xp.toLocaleString()} XP</span>
                  </div>

                  {isFirst && (
                    <Trophy className="absolute bottom-4 opacity-20 text-gold w-16 h-16" strokeWidth={1} />
                  )}
                </div>
              </div>
            )
          })}
        </div>
      )}

      {/* List View */}
      <div className="bg-surface border border-border/60 rounded-2xl overflow-hidden shadow-[0_2px_15px_-5px_rgba(0,0,0,0.05)]">
        
        {/* Table Header */}
        <div className="grid grid-cols-[3rem_minmax(120px,1fr)_4rem_4rem_4rem] md:grid-cols-[4rem_minmax(200px,1fr)_6rem_6rem_6rem] gap-2 p-4 border-b border-border/40 text-[10px] md:text-xs font-bold text-text-muted uppercase tracking-wider items-center">
          <div className="text-center">Rank</div>
          <div>Player</div>
          <div className="text-right">Level</div>
          <div className="text-right">XP</div>
          <div className="text-right hidden sm:block">Streak</div>
        </div>

        {/* Table Body */}
        <div className="divide-y divide-border/30">
          {profiles.map((player, index) => {
            const rank = index + 1
            const isCurrentUser = currentUserProfile?.id === player.id
            const avatarInfo = getAvatarDetails(player.avatar)
            
            // Highlight current user
            const rowClass = isCurrentUser ? 'bg-accent/5 hover:bg-accent/10' : 'hover:bg-bg/50'

            return (
              <div key={player.id} className={`grid grid-cols-[3rem_minmax(120px,1fr)_4rem_4rem_4rem] md:grid-cols-[4rem_minmax(200px,1fr)_6rem_6rem_6rem] gap-2 p-4 items-center transition-colors ${rowClass}`}>
                
                <div className="text-center font-black text-sm md:text-base text-text-muted">
                  {rank}
                </div>
                
                <div className="flex items-center gap-3 overflow-hidden">
                  <span className="text-xl md:text-2xl shrink-0">{avatarInfo.emoji}</span>
                  <div className="min-w-0">
                    <p className="font-bold text-text-primary truncate text-sm md:text-base hidden sm:block">
                      {player.display_name} {isCurrentUser && <span className="ml-2 text-[10px] font-black uppercase text-accent bg-accent/20 px-2 py-0.5 rounded-full">You</span>}
                    </p>
                    <p className="font-bold text-text-primary truncate text-sm md:text-base sm:hidden">
                       {player.display_name}
                    </p>
                    <p className="text-[10px] md:text-xs text-text-muted font-medium truncate">{avatarInfo.label}</p>
                  </div>
                </div>
                
                <div className="text-right font-black text-sm md:text-base">
                  {getLevel(player.total_xp)}
                </div>
                
                <div className="text-right font-mono font-bold text-accent text-sm flex items-center justify-end gap-1">
                   {player.total_xp.toLocaleString()}
                </div>

                <div className="text-right font-mono font-bold text-streak hidden sm:flex items-center justify-end gap-1 text-sm md:text-base border-l border-border/40 pl-2">
                   {player.current_streak} <span className="text-[10px] uppercase text-text-muted opacity-50">days</span>
                </div>
                
              </div>
            )
          })}
          
          {profiles.length === 0 && !loading && (
            <div className="p-12 text-center text-text-muted font-medium text-sm">
              No adventurers found in this realm yet.
            </div>
          )}
        </div>
      </div>
        </div>
      </main>
    </div>
  )
}
