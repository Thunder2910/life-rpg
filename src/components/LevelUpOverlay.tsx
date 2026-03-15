"use client"

import { useEffect, useState } from 'react'

export function LevelUpOverlay({ level, onDismiss }: { level: number, onDismiss: () => void }) {
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false)
      setTimeout(onDismiss, 400) // allow fade out to finish
    }, 3000)
    return () => clearTimeout(timer)
  }, [onDismiss])

  return (
    <div 
      className={`fixed inset-0 z-50 flex items-center justify-center pointer-events-none p-4 transition-opacity duration-300 ${visible ? 'opacity-100' : 'opacity-0'}`}
    >
      <div className="absolute inset-0 bg-black/60 backdrop-blur-md" />
      <div className="relative bg-surface border-4 border-accent p-10 rounded-[2rem] shadow-2xl shadow-accent/50 flex flex-col items-center gap-6 animate-bump pointer-events-auto">
        <div className="text-7xl animate-bounce">✨</div>
        <div className="text-center">
          <h2 className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-b from-accent to-purple-400 drop-shadow-sm">
            LEVEL UP!
          </h2>
          <p className="text-2xl font-bold mt-2">You reached Level <span className="text-accent">{level}</span></p>
        </div>
        <button 
          onClick={() => {
            setVisible(false)
            setTimeout(onDismiss, 300)
          }}
          className="mt-4 px-8 py-3 bg-accent hover:bg-accent/90 text-white font-bold rounded-xl transition-transform hover:scale-105"
        >
          Awesome!
        </button>
      </div>
    </div>
  )
}
