"use client"

import { useEffect, useState, useCallback } from 'react'
import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'
import { Navbar } from '@/components/Navbar'
import { XPBar } from '@/components/XPBar'
import { StatsGrid } from '@/components/StatsGrid'
import { QuickAddTask } from '@/components/QuickAddTask'
import { TaskCard } from '@/components/TaskCard'
import { LevelUpOverlay } from '@/components/LevelUpOverlay'
import { Profile, Task } from '@/lib/types'
import { getLevel } from '@/lib/constants'

export default function Dashboard() {
  const [profile, setProfile] = useState<Profile | null>(null)
  const [tasks, setTasks] = useState<Task[]>([])
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState('active')
  const [levelUp, setLevelUp] = useState<number | null>(null)
  const [tipIndex, setTipIndex] = useState(0)
  const supabase = createClient()
  const router = useRouter()

  const PRO_TIPS = [
    "Break large scary tasks into tiny mini-quests to build momentum and farm extra XP.",
    "Reward yourself immediately after finishing a hard task to build lasting neural pathways.",
    "A 5-minute task completed today beats a 5-hour task planned for tomorrow.",
    "If it takes less than 2 minutes, do it now. Easy XP.",
    "Keep your streak alive. Even 1 tiny task a day maintains your momentum."
  ]

  useEffect(() => {
    // Rotate tip every day or random on mount
    setTipIndex(Math.floor(Math.random() * PRO_TIPS.length))
  }, [])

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

    const { data: tasks } = await supabase
      .from('tasks')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false })

    if (profile) {
      setProfile(profile)
    } else {
      router.push('/onboarding')
      return
    }
    if (tasks) setTasks(tasks)
    setLoading(false)
  }, [supabase, router])

  useEffect(() => {
    fetchData()
  }, [fetchData])

  const handleAddTask = async (taskData: any) => {
    if (!profile) return
    const { data, error } = await supabase
      .from('tasks')
      .insert([{ ...taskData, user_id: profile.id }])
      .select()
      .single()

    if (data) {
      setTasks([data, ...tasks])
    }
  }

  const handleCompleteTask = async (task: Task) => {
    if (!profile) return
    const now = new Date().toISOString()
    const todayStr = new Date().toLocaleDateString('en-IN', { timeZone: 'Asia/Kolkata' }).split('/').reverse().join('-')
    
    // Streak logic
    let newStreak = profile.current_streak
    
    if (profile.last_active_date !== todayStr) {
      const lastActive = profile.last_active_date ? new Date(profile.last_active_date) : null
      const today = new Date(todayStr)
      if (lastActive) {
        const diffTime = today.getTime() - lastActive.getTime()
        const diffDays = Math.round(diffTime / (1000 * 60 * 60 * 24))
        
        if (diffDays === 1) {
          // Exactly one day difference, increment
          newStreak += 1
        } else if (diffDays > 1) {
          // Missed a day, reset to 1
          newStreak = 1
        }
      } else {
        // First task ever
        newStreak = 1
      }
    }

    const newXp = profile.total_xp + task.xp_reward
    const newCoins = profile.coins + task.coin_reward

    // Check level up
    const currentLevel = getLevel(profile.total_xp)
    const newLevel = getLevel(newXp)
    if (newLevel > currentLevel) {
      setLevelUp(newLevel)
    }

    // Update Profile
    await supabase
      .from('profiles')
      .update({
        total_xp: newXp,
        coins: newCoins,
        current_streak: newStreak,
        last_active_date: todayStr
      })
      .eq('id', profile.id)

    // Update Task
    await supabase
      .from('tasks')
      .update({
        completed: true,
        completed_at: now
      })
      .eq('id', task.id)

    fetchData() // Refresh data
  }

  const activeTasks = tasks.filter(t => !t.completed)
  const completedToday = tasks.filter(t => {
    if (!t.completed || !t.completed_at) return false
    const completedDate = new Date(t.completed_at).toLocaleDateString('en-IN', { timeZone: 'Asia/Kolkata' })
    const today = new Date().toLocaleDateString('en-IN', { timeZone: 'Asia/Kolkata' })
    return completedDate === today
  })

  return (
    <div className="min-h-screen bg-bg flex font-sans">
      <Navbar />
      
      <main className="flex-1 md:pl-[260px] flex flex-col min-h-screen overflow-x-hidden pt-[60px] md:pt-0">
        
        {/* Horizontal Navigation Tabs */}
        <div className="bg-surface border-b border-border/50 px-6 md:px-10 pt-8 flex gap-8 items-end">
           <button 
             onClick={() => setActiveTab('active')} 
             className={`pb-4 text-[13px] font-bold border-b-[3px] transition-colors ${activeTab === 'active' ? 'border-accent text-text-primary' : 'border-transparent text-text-muted hover:text-text-primary'}`}
           >
             Active Quests
           </button>
           <button 
             onClick={() => setActiveTab('conquered')} 
             className={`pb-4 text-[13px] font-bold border-b-[3px] transition-colors ${activeTab === 'conquered' ? 'border-accent text-text-primary' : 'border-transparent text-text-muted hover:text-text-primary'}`}
           >
             Conquered
           </button>
        </div>

        {/* Dashboard Content */}
        <div className="flex-1 p-6 md:p-10 max-w-7xl w-full mx-auto relative">
           
           {loading ? (
             <div className="fade-in space-y-8 mt-10">
                  {/* Header Skeleton */}
                  <div>
                    <div className="h-10 bg-border/20 rounded-lg w-1/3 mb-2 relative overflow-hidden"><div className="absolute inset-0 -translate-x-full animate-[shimmer_1.5s_infinite] bg-gradient-to-r from-transparent via-border/10 to-transparent skew-x-12" /></div>
                    <div className="h-6 bg-border/10 rounded-lg w-1/4 relative overflow-hidden"><div className="absolute inset-0 -translate-x-full animate-[shimmer_1.5s_infinite] bg-gradient-to-r from-transparent via-border/10 to-transparent skew-x-12" /></div>
                  </div>

                  {/* Top Stats Skeleton */}
                  <div className="grid md:grid-cols-3 gap-4 md:gap-6 mb-8">
                     {[1,2,3].map(i => (
                       <div key={i} className="bg-surface/50 border border-border/40 rounded-xl p-6 md:p-7 flex items-center md:items-start gap-5 relative overflow-hidden">
                         <div className="p-3 bg-border/20 rounded-lg shrink-0 w-[50px] h-[50px]"></div>
                         <div className="w-full space-y-3">
                           <div className="h-4 bg-border/20 rounded-md w-3/4"></div>
                           <div className="h-3 bg-border/10 rounded-md w-full"></div>
                         </div>
                         <div className="absolute inset-0 -translate-x-full animate-[shimmer_1.5s_infinite] bg-gradient-to-r from-transparent via-border/10 to-transparent skew-x-12" />
                       </div>
                     ))}
                  </div>
                  
                  {/* Bottom Split Skeleton */}
                  <div className="flex flex-col xl:flex-row gap-8">
                     <div className="flex-1 space-y-4">
                       <div className="h-10 bg-border/20 rounded-xl w-1/2 mb-6 relative overflow-hidden"><div className="absolute inset-0 -translate-x-full animate-[shimmer_1.5s_infinite] bg-gradient-to-r from-transparent via-border/10 to-transparent skew-x-12" /></div>
                       {[1,2,3,4].map(i => (
                         <div key={i} className="bg-surface/50 border border-border/40 rounded-xl p-4 flex items-center gap-4 relative overflow-hidden">
                           <div className="w-6 h-6 rounded bg-border/20 shrink-0"></div>
                           <div className="flex-1 space-y-2">
                             <div className="h-4 bg-border/20 rounded-md w-1/2"></div>
                             <div className="h-3 bg-border/10 rounded-md w-1/4"></div>
                           </div>
                           <div className="absolute inset-0 -translate-x-full animate-[shimmer_1.5s_infinite] bg-gradient-to-r from-transparent via-border/10 to-transparent skew-x-12" />
                         </div>
                       ))}
                     </div>
                     <div className="w-full xl:w-80 space-y-6">
                       <div className="h-48 bg-surface/50 border border-border/40 rounded-xl relative overflow-hidden">
                          <div className="absolute inset-0 -translate-x-full animate-[shimmer_1.5s_infinite] bg-gradient-to-r from-transparent via-border/10 to-transparent skew-x-12" />
                       </div>
                     </div>
                  </div>
             </div>
           ) : !profile ? null : (
             <div className="space-y-8 fade-in">
                
                {activeTab === 'active' && (
                  <StatsGrid 
                    xp={profile.total_xp}
                    coins={profile.coins}
                    streak={profile.current_streak}
                    completedToday={completedToday.length}
                  />
                )}

                <div className="flex flex-col md:flex-row gap-8">
                  
                  {/* Left Main Area: Task List */}
                  <div className="flex-[3]">
                    <div className="flex items-center justify-between mb-4">
                      <div className="text-[11px] font-bold text-text-muted uppercase tracking-wider">
                        {activeTab === 'active' ? 'Yesterdays actions' : 'Recent Victories'}
                      </div>
                    </div>

                    <div className="bg-surface border border-border/60 rounded-xl shadow-[0_2px_15px_-5px_rgba(0,0,0,0.05)] overflow-hidden">
                      {/* Table Header */}
                      <div className="flex items-center justify-between py-3 px-5 bg-bg/40 border-b border-border/60 text-[10px] font-bold text-text-muted uppercase tracking-wider">
                        <div className="flex-[2]">Title</div>
                        <div className="flex-1 hidden sm:block">Status</div>
                        <div className="flex-1 hidden md:block">Rewards</div>
                        <div className="flex-[0.5] text-right">Date</div>
                      </div>

                      {/* List */}
                      <div className="divide-y divide-border/30">
                        {activeTab === 'active' ? (
                           activeTasks.length === 0 ? (
                             <div className="p-8 text-center text-sm font-medium text-text-muted">No active quests. Time to rest or add more!</div>
                           ) : (
                             activeTasks.map(task => <TaskCard key={task.id} task={task} onComplete={handleCompleteTask} />)
                           )
                        ) : (
                           completedToday.length === 0 ? (
                             <div className="p-8 text-center text-sm font-medium text-text-muted">No quests conquered today yet.</div>
                           ) : (
                             completedToday.map(task => <TaskCard key={task.id} task={task} onComplete={handleCompleteTask} />)
                           )
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Right Sidebar Area: Progress & Actions */}
                  <div className="flex-[1] space-y-6">
                    
                    <div className="bg-surface border border-border/60 rounded-xl p-5 shadow-[0_2px_15px_-5px_rgba(0,0,0,0.05)]">
                      <h3 className="font-bold text-sm mb-4">XP Progression</h3>
                      <div className="mb-2">
                        <span className="text-2xl font-black text-accent">{getLevel(profile.total_xp)}</span>
                        <span className="text-[10px] text-text-muted font-bold ml-1 uppercase tracking-widest">Level</span>
                      </div>
                      <XPBar xp={profile.total_xp} />
                    </div>

                    <div className="bg-surface border border-border/60 rounded-xl p-5 shadow-[0_2px_15px_-5px_rgba(0,0,0,0.05)]">
                      <h3 className="font-bold text-sm mb-4">Add Objective</h3>
                      <QuickAddTask onAdd={handleAddTask} />
                    </div>

                    <div className="bg-bg/50 border border-border/40 rounded-xl p-5 cursor-pointer hover:bg-bg/80 transition-colors" onClick={() => setTipIndex((prev) => (prev + 1) % PRO_TIPS.length)}>
                       <h3 className="text-xs font-bold uppercase tracking-wider text-text-muted mb-2 flex items-center justify-between">
                         Pro Tip
                         <span className="text-[10px] lowercase italic opacity-50">Click to swap</span>
                       </h3>
                       <p className="text-xs text-text-muted leading-relaxed font-medium min-h-[40px]">{PRO_TIPS[tipIndex]}</p>
                    </div>

                  </div>

                </div>
             </div>
           )}
        </div>
      </main>

      {levelUp && <LevelUpOverlay level={levelUp} onDismiss={() => setLevelUp(null)} />}
    </div>
  )
}
