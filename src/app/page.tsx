import Link from 'next/link'
import { ArrowRight, Flame, Target, Gift, Zap, Shield, Sparkles, Sword, Play } from 'lucide-react'

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-bg overflow-x-hidden selection:bg-accent/30 selection:text-accent font-sans">
      
      {/* Dynamic Background */}
      <div className="fixed inset-0 pointer-events-none -z-10 overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-accent/20 blur-[120px] rounded-full mix-blend-screen animate-pulse duration-10000" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-500/10 blur-[120px] rounded-full mix-blend-screen animate-pulse duration-7000" />
      </div>

      {/* Navigation */}
      <nav className="fixed top-0 w-full p-4 md:p-6 z-50 bg-bg/60 backdrop-blur-xl border-b border-border/50">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-accent to-purple-500 flex items-center justify-center text-white font-black">L</div>
            <div className="text-xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-accent to-purple-400">
              LifeRPG
            </div>
          </div>
          <div className="flex items-center gap-6">
            <Link href="#features" className="hidden md:block font-bold text-sm text-text-muted hover:text-text-primary transition-colors">
              Features
            </Link>
            <Link href="/login" className="font-bold text-sm text-text-muted hover:text-text-primary transition-colors">
              Log In
            </Link>
            <Link href="/signup" className="bg-text-primary text-bg hover:scale-105 active:scale-95 px-5 py-2.5 rounded-xl font-bold transition-all shadow-lg text-sm">
              Play Now
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 md:pt-48 md:pb-32 px-6 relative">
        <div className="max-w-5xl mx-auto text-center animate-fade-in relative z-10">
          
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-accent/20 bg-accent/5 text-accent font-bold text-xs uppercase tracking-widest mb-8 animate-bounce">
            <Sparkles size={14} />
            <span>Productivity Gamified</span>
          </div>
          
          <h1 className="text-5xl md:text-8xl font-black tracking-tighter leading-[1.05] mb-8">
            Level up your <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent via-purple-400 to-accent bg-300% animate-gradient">
              real life.
            </span>
          </h1>
          
          <p className="text-lg md:text-2xl text-text-muted mb-12 max-w-2xl mx-auto font-medium leading-relaxed">
            Turn your daily chores, habits, and goals into epic quests. Earn XP, build untouchable streaks, and reward yourself guilt-free.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/signup" className="w-full sm:w-auto bg-accent hover:bg-accent/90 text-white px-8 py-4 rounded-2xl font-black text-lg transition-transform hover:scale-105 shadow-xl shadow-accent/30 flex items-center justify-center gap-2 group">
              Start Free Journey
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link href="#preview" className="w-full sm:w-auto bg-surface border-2 border-border hover:border-text-muted text-text-primary px-8 py-4 rounded-2xl font-bold text-lg transition-all flex items-center justify-center gap-2 group">
              <Play size={20} className="text-text-muted group-hover:text-text-primary transition-colors" />
              See how it works
            </Link>
          </div>
        </div>

        {/* Dashboard Preview Mockup */}
        <div id="preview" className="max-w-6xl mx-auto mt-24 relative perspective-1000">
          <div className="absolute inset-0 bg-gradient-to-t from-bg via-transparent to-transparent z-10 top-1/2" />
          <div className="rounded-t-[2rem] border-x border-t border-border/50 bg-surface/50 backdrop-blur-md p-4 rotate-x-12 scale-95 shadow-2xl relative overflow-hidden group">
            
            <div className="flex items-center gap-2 mb-4 px-2">
              <div className="w-3 h-3 rounded-full bg-red-400/50" />
              <div className="w-3 h-3 rounded-full bg-amber-400/50" />
              <div className="w-3 h-3 rounded-full bg-green-400/50" />
            </div>

            <div className="grid md:grid-cols-4 gap-6 opacity-80 group-hover:opacity-100 transition-opacity duration-500">
              <div className="md:col-span-1 space-y-4">
                 <div className="h-20 rounded-2xl bg-border/40 animate-pulse" />
                 <div className="h-12 rounded-xl bg-border/40 animate-pulse delay-75" />
                 <div className="h-12 rounded-xl bg-border/40 animate-pulse delay-100" />
                 <div className="h-12 rounded-xl bg-accent/20 border border-accent/20 animate-pulse delay-150" />
              </div>
              <div className="md:col-span-3 space-y-6">
                 <div className="flex gap-4">
                    <div className="h-32 flex-1 rounded-2xl bg-border/40 animate-pulse" />
                    <div className="h-32 flex-1 rounded-2xl bg-border/40 animate-pulse delay-75" />
                    <div className="h-32 flex-1 rounded-2xl bg-border/40 animate-pulse delay-100" />
                 </div>
                 <div className="h-48 rounded-2xl bg-surface border-2 border-border p-6 flex flex-col gap-4">
                    <div className="h-6 w-1/3 bg-border rounded" />
                    <div className="flex-1 border-2 border-dashed border-border/50 rounded-xl" />
                 </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Showcase */}
      <section id="features" className="py-24 px-6 bg-surface/30 border-y border-border/50">
        <div className="max-w-6xl mx-auto">
          
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-5xl font-black mb-4 tracking-tight">Everything you need to <br className="md:hidden" /><span className="text-accent text-glow">succeed</span></h2>
            <p className="text-text-muted font-medium text-lg">Designed to hack your dopamine and keep you focused.</p>
          </div>

          <div className="space-y-24">
            
            {/* Feature 1: Quests */}
            <div className="flex flex-col md:flex-row items-center gap-12 md:gap-24">
              <div className="flex-1 space-y-6">
                <div className="w-16 h-16 bg-accent/10 border border-accent/20 text-accent rounded-3xl flex items-center justify-center mb-6">
                  <Sword size={32} />
                </div>
                <h3 className="text-4xl font-black tracking-tight">Epic Quests & Tasks</h3>
                <p className="text-xl text-text-muted leading-relaxed font-medium">
                  Break down your overwhelming projects into bite-sized quests. Assign custom XP and Gold rewards based on difficulty. Watch your character grow as you crush your to-do list.
                </p>
                <ul className="space-y-3 font-bold text-text-primary">
                  <li className="flex items-center gap-3"><div className="w-6 h-6 rounded-full bg-accent/20 flex items-center justify-center text-accent">✓</div> Categorize by Work, Health, Reading</li>
                  <li className="flex items-center gap-3"><div className="w-6 h-6 rounded-full bg-accent/20 flex items-center justify-center text-accent">✓</div> Satisfying animated completions</li>
                </ul>
              </div>
              <div className="flex-1 w-full bg-surface border border-border p-6 md:p-10 rounded-[2.5rem] card-glow shadow-xl relative group">
                  <div className="absolute inset-0 bg-gradient-to-tr from-accent/5 to-transparent rounded-[2.5rem] pointer-events-none" />
                  <div className="space-y-4 relative z-10 transition-transform group-hover:scale-[1.02] duration-500">
                    <div className="bg-bg border border-border p-5 rounded-2xl flex items-center justify-between shadow-sm">
                      <div className="flex items-center gap-4">
                        <div className="w-6 h-6 rounded-full border-2 border-border" />
                        <div>
                          <div className="font-bold">Finish Final Report</div>
                          <div className="text-xs text-text-muted mt-1 uppercase tracking-wider font-bold">Work</div>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <span className="text-xs font-bold bg-accent/10 text-accent px-2 py-1 rounded-md">+50 XP</span>
                        <span className="text-xs font-bold bg-gold/10 text-gold px-2 py-1 rounded-md">+20 🪙</span>
                      </div>
                    </div>
                    <div className="bg-success/5 border border-success/20 p-5 rounded-2xl flex items-center justify-between shadow-sm opacity-80">
                      <div className="flex items-center gap-4">
                        <div className="w-6 h-6 rounded-full bg-success flex items-center justify-center text-white text-xs">✓</div>
                        <div>
                          <div className="font-bold line-through text-text-muted">Morning Gym Session</div>
                          <div className="text-xs text-text-muted mt-1 uppercase tracking-wider font-bold">Health</div>
                        </div>
                      </div>
                    </div>
                  </div>
              </div>
            </div>

            {/* Feature 2: Streaks & Levels */}
            <div className="flex flex-col md:flex-row-reverse items-center gap-12 md:gap-24">
              <div className="flex-1 space-y-6">
                <div className="w-16 h-16 bg-streak/10 border border-streak/20 text-streak rounded-3xl flex items-center justify-center mb-6">
                  <Flame size={32} />
                </div>
                <h3 className="text-4xl font-black tracking-tight">Streaks & Leveling</h3>
                <p className="text-xl text-text-muted leading-relaxed font-medium">
                  Don't break the chain. Complete at least one quest a day to keep your streak aflame. Reach new XP thresholds to trigger a massive level-up celebration.
                </p>
                <ul className="space-y-3 font-bold text-text-primary">
                  <li className="flex items-center gap-3"><div className="w-6 h-6 rounded-full bg-streak/20 flex items-center justify-center text-streak">✓</div> Daily streak tracking</li>
                  <li className="flex items-center gap-3"><div className="w-6 h-6 rounded-full bg-streak/20 flex items-center justify-center text-streak">✓</div> Beautiful animated XP progress bar</li>
                </ul>
              </div>
              <div className="flex-1 w-full bg-surface border border-border p-6 md:p-10 rounded-[2.5rem] card-glow shadow-xl relative group">
                  <div className="absolute inset-0 bg-gradient-to-tr from-streak/5 to-transparent rounded-[2.5rem] pointer-events-none" />
                  <div className="relative z-10 transition-transform group-hover:scale-[1.02] duration-500 space-y-6">
                     <div className="bg-bg border border-border p-6 rounded-3xl flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <Flame size={40} className="text-streak animate-pulse" />
                          <div>
                            <div className="text-sm font-bold uppercase tracking-widest text-text-muted mb-1">Current Streak</div>
                            <div className="text-2xl font-black">14 <span className="text-lg text-text-muted font-medium">Days</span></div>
                          </div>
                        </div>
                     </div>
                     <div className="bg-bg border border-border p-6 rounded-3xl">
                        <div className="flex justify-between items-end mb-3">
                          <div className="bg-accent/10 px-3 py-1 rounded-lg border border-accent/20">
                            <span className="text-sm font-bold text-accent uppercase tracking-wider mr-1">Lvl</span>
                            <span className="text-xl font-black text-accent">5</span>
                          </div>
                          <span className="text-xs font-bold text-text-muted">20 XP to next</span>
                        </div>
                        <div className="w-full bg-border rounded-full h-4 overflow-hidden relative">
                          <div className="bg-accent h-full w-[80%] rounded-full relative overflow-hidden">
                            <div className="absolute inset-0 bg-white/20 w-1/2 -skew-x-12 animate-shimmer" />
                          </div>
                        </div>
                     </div>
                  </div>
              </div>
            </div>

            {/* Feature 3: Rewards */}
            <div className="flex flex-col md:flex-row items-center gap-12 md:gap-24">
              <div className="flex-1 space-y-6">
                <div className="w-16 h-16 bg-gold/10 border border-gold/20 text-gold rounded-3xl flex items-center justify-center mb-6">
                  <Gift size={32} />
                </div>
                <h3 className="text-4xl font-black tracking-tight">Real Life Rewards</h3>
                <p className="text-xl text-text-muted leading-relaxed font-medium">
                  What's the point of gold if you can't spend it? Set up your own real-world rewards and purchase them guilt-free with the coins you earned from hard work.
                </p>
                <ul className="space-y-3 font-bold text-text-primary">
                  <li className="flex items-center gap-3"><div className="w-6 h-6 rounded-full bg-gold/20 flex items-center justify-center text-gold">✓</div> Self-defined reward economy</li>
                  <li className="flex items-center gap-3"><div className="w-6 h-6 rounded-full bg-gold/20 flex items-center justify-center text-gold">✓</div> Visual storefront for your treats</li>
                </ul>
              </div>
              <div className="flex-1 w-full">
                  <div className="grid grid-cols-2 gap-4 relative z-10 transition-transform hover:scale-[1.02] duration-500">
                     <div className="bg-surface border-2 border-border p-6 rounded-3xl flex flex-col items-center justify-center gap-4 card-glow">
                        <div className="text-5xl">🎮</div>
                        <div className="font-bold text-center leading-tight">1Hr Video Games</div>
                        <button className="bg-gold/15 text-gold font-bold w-full py-3 rounded-xl">🪙 100</button>
                     </div>
                     <div className="bg-surface border-2 border-border p-6 rounded-3xl flex flex-col items-center justify-center gap-4 card-glow mt-8">
                        <div className="text-5xl">🍕</div>
                        <div className="font-bold text-center leading-tight">Order Pizza</div>
                        <button className="bg-surface border-2 border-border text-text-muted font-bold w-full py-3 rounded-xl opacity-80 text-sm">need 150 🪙</button>
                     </div>
                  </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Grid Features */}
      <section className="py-24 px-6 border-b border-border/50">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl font-black mb-16">Everything packed into one dashboard</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
            <div className="flex flex-col items-center gap-3">
              <Shield size={40} className="text-text-muted mb-2" />
              <h4 className="font-bold text-lg">Choose your Class</h4>
              <p className="text-sm text-text-muted">Knight, Mage, Ranger - pick your avatar.</p>
            </div>
            <div className="flex flex-col items-center gap-3">
              <Zap size={40} className="text-text-muted mb-2" />
              <h4 className="font-bold text-lg">Quick Add</h4>
              <p className="text-sm text-text-muted">Instantly drop tasks in from your dashboard.</p>
            </div>
            <div className="flex flex-col items-center gap-3">
              <Target size={40} className="text-text-muted mb-2" />
              <h4 className="font-bold text-lg">Detailed Stats</h4>
              <p className="text-sm text-text-muted">Track your experience, tasks done, and progression.</p>
            </div>
            <div className="flex flex-col items-center gap-3">
              <Sparkles size={40} className="text-text-muted mb-2" />
              <h4 className="font-bold text-lg">Light & Dark Mode</h4>
              <p className="text-sm text-text-muted">Beautifully aesthetic themes out of the box.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-accent/5" />
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="text-5xl md:text-7xl font-black tracking-tight mb-8">
            Ready to start your <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-purple-400">adventure?</span>
          </h2>
          <p className="text-xl text-text-muted mb-10 font-medium max-w-xl mx-auto">
            Join other heroes who are leveling up their productivity and crushing their goals daily.
          </p>
          <Link href="/signup" className="inline-flex items-center gap-3 bg-accent hover:bg-accent/90 text-white px-10 py-5 rounded-2xl font-black text-xl transition-transform hover:scale-105 shadow-2xl shadow-accent/40">
            Create Free Account
            <ArrowRight size={24} />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/50 py-12 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
             <div className="w-6 h-6 rounded bg-gradient-to-br from-accent to-purple-500 flex items-center justify-center text-white font-black text-xs">L</div>
             <div className="font-black text-text-muted">LifeRPG</div>
          </div>
          <div className="text-sm font-medium text-text-muted">
            Gamified productivity for the modern hero.
          </div>
        </div>
      </footer>

    </div>
  )
}
