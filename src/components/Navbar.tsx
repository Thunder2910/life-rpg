"use client"

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { LayoutDashboard, Gift, User, LogOut, Sun, Moon, Trophy } from 'lucide-react'
import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'
import { useTheme } from 'next-themes'
import { useEffect, useState } from 'react'

import { AVATARS } from '@/lib/constants'

export function Navbar() {
  const pathname = usePathname()
  const router = useRouter()
  const supabase = createClient()
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  const [userEmail, setUserEmail] = useState('Hero')
  const [avatar, setAvatar] = useState<string | null>(null)

  useEffect(() => {
    setMounted(true)
    supabase.auth.getUser().then(({ data }: any) => {
      if (data?.user?.email) setUserEmail(data.user.email.split('@')[0])
      if (data?.user?.id) {
        supabase.from('profiles').select('avatar').eq('id', data.user.id).single().then(({data: profileData}: any) => {
          if (profileData?.avatar) {
            const avatarInfo = AVATARS.find(a => a.key === profileData.avatar)
            if (avatarInfo) setAvatar(avatarInfo.emoji)
          }
        })
      }
    })
  }, [supabase])

  const handleLogout = async () => {
    await supabase.auth.signOut()
    router.push('/')
  }

  const mainLinks = [
    { label: 'Home', href: '/dashboard', icon: LayoutDashboard },
    { label: 'Rewards', href: '/rewards', icon: Gift },
    { label: 'Leaderboard', href: '/leaderboard', icon: Trophy },
    { label: 'Profile', href: '/profile', icon: User },
  ]

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex flex-col w-[260px] h-screen bg-bg border-r border-border fixed left-0 top-0 z-40 overflow-y-auto">
        <div className="p-4 flex items-center gap-3 border-b border-border/50 sticky top-0 bg-bg/90 backdrop-blur-sm z-10">
          <div className="w-8 h-8 rounded-lg bg-surface border border-border/60 flex items-center justify-center text-lg shadow-sm shrink-0 relative overflow-hidden">
            {avatar ? avatar : (
              <div className="absolute inset-0 bg-border/30 animate-pulse" />
            )}
          </div>
          <span className="font-bold text-text-primary text-sm tracking-tight truncate w-full">
            {userEmail}'s Workspace
          </span>
        </div>

        <div className="p-4">
          <button className="w-full flex items-center justify-center gap-2 bg-text-primary text-bg hover:opacity-90 transition-opacity rounded-md py-2 text-sm font-semibold shadow-sm text-center">
            <span className="text-lg leading-none">+</span> Create new task
          </button>
        </div>

        <div className="px-3 pb-4 flex-1">
          <div className="text-[10px] font-bold text-text-muted uppercase tracking-wider mb-2 px-2">Main</div>
          <nav className="space-y-0.5">
            {mainLinks.map((item) => {
              const Icon = item.icon
              const active = pathname === item.href
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-3 px-2 py-2 rounded-md transition-colors text-sm font-medium ${
                    active 
                      ? 'bg-surface border border-border/50 text-text-primary shadow-sm' 
                      : 'text-text-muted hover:bg-surface/50 hover:text-text-primary border border-transparent'
                  }`}
                >
                  <Icon size={18} className={active ? "text-accent" : ""} />
                  {item.label}
                </Link>
              )
            })}
          </nav>
        </div>

        <div className="p-4 border-t border-border/50 space-y-2 mt-auto">
          {mounted && (
            <button 
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="w-full flex items-center gap-3 px-2 py-2 rounded-md text-text-muted hover:bg-surface/50 hover:text-text-primary transition-colors text-sm font-medium"
            >
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
              Theme
            </button>
          )}
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-2 py-2 rounded-md text-text-muted hover:text-red-500 hover:bg-red-500/10 transition-colors text-sm font-medium"
          >
            <LogOut size={18} />
            Logout
          </button>
        </div>
      </aside>

      {/* Mobile Bottom Nav */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-surface/90 backdrop-blur-lg border-t border-border flex justify-around p-2 pb-safe z-50 shadow-[0_-5px_15px_-10px_rgba(0,0,0,0.1)]">
        {mainLinks.map((item) => {
          const Icon = item.icon
          const active = pathname === item.href
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex flex-col items-center gap-1 p-2 rounded-xl transition-colors ${
                active ? 'text-accent font-bold' : 'text-text-muted font-medium'
              }`}
            >
              <div className={`p-1.5 rounded-xl transition-all ${active ? 'bg-accent/10' : ''}`}>
                <Icon size={20} />
              </div>
              <span className="text-[10px] uppercase tracking-wider">{item.label}</span>
            </Link>
          )
        })}
      </nav>

      {/* Mobile Top Bar */}
      <div className="md:hidden fixed top-0 left-0 right-0 bg-surface/90 backdrop-blur-lg border-b border-border px-4 py-3 flex justify-between items-center z-40">
        <div className="flex items-center gap-2">
           <div className="w-6 h-6 rounded bg-surface border border-border/60 flex items-center justify-center text-sm shrink-0 relative overflow-hidden">
             {avatar ? avatar : <div className="absolute inset-0 bg-border/30 animate-pulse" />}
           </div>
           <span className="font-bold text-sm tracking-tight text-text-primary">LifeRPG</span>
        </div>
        <div className="flex items-center gap-2">
          {mounted && (
            <button 
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="p-1.5 rounded-md text-text-muted"
            >
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </button>
          )}
          <button onClick={handleLogout} className="p-1.5 rounded-md text-text-muted hover:text-red-500 hover:bg-red-500/10 transition-colors">
            <LogOut size={18} />
          </button>
        </div>
      </div>
    </>
  )
}
