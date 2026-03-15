"use client"

import { AVATARS } from '@/lib/constants'
import { Check } from 'lucide-react'

export function AvatarPicker({ selected, onSelect }: { selected: string, onSelect: (key: string) => void }) {
  return (
    <div className="grid grid-cols-4 gap-4">
      {AVATARS.map((avatar) => (
        <button
          key={avatar.key}
          onClick={() => onSelect(avatar.key)}
          type="button"
          className={`relative p-4 rounded-xl flex flex-col justify-center items-center gap-2 transition-all ${
            selected === avatar.key 
              ? 'ring-2 ring-accent bg-border scale-105 shadow-lg shadow-accent/20' 
              : 'bg-surface border border-border hover:bg-border/50 hover:scale-105'
          }`}
        >
          <span className="text-3xl lg:text-4xl">{avatar.emoji}</span>
          <span className="text-xs font-medium">{avatar.label}</span>
          {selected === avatar.key && (
            <div className="absolute -top-2 -right-2 bg-accent text-white w-6 h-6 rounded-full flex items-center justify-center shadow-md">
              <Check size={14} strokeWidth={3} />
            </div>
          )}
        </button>
      ))}
    </div>
  )
}
