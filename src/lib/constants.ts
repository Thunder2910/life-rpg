export const AVATARS = [
  { key: 'knight', emoji: '⚔️', label: 'Knight', color: 'bg-blue-500' },
  { key: 'mage', emoji: '🧙‍♂️', label: 'Mage', color: 'bg-purple-500' },
  { key: 'rogue', emoji: '🗡️', label: 'Rogue', color: 'bg-zinc-700' },
  { key: 'cleric', emoji: '✨', label: 'Cleric', color: 'bg-yellow-500' },
  { key: 'ranger', emoji: '🏹', label: 'Ranger', color: 'bg-green-600' },
  { key: 'bard', emoji: '🎵', label: 'Bard', color: 'bg-pink-500' },
  { key: 'alchemist', emoji: '🧪', label: 'Alchemist', color: 'bg-emerald-500' },
  { key: 'paladin', emoji: '🛡️', label: 'Paladin', color: 'bg-amber-500' },
];

export const CATEGORIES = ['Workout', 'Learning', 'Work', 'Health', 'Chores', 'Other'];

// Total XP required to reach a specific level (L1=0, L2=100, L3=300, L4=600...)
export const getTotalXpForLevel = (level: number) => 50 * (level - 1) * level;

// Calculate current level based on total XP
export const getLevel = (xp: number) => Math.floor((1 + Math.sqrt(1 + 8 * xp / 100)) / 2);

// Returns decimal percentage (0 to 1) of progress toward the NEXT level
export const getXPProgress = (xp: number) => {
  const currentLevel = getLevel(xp);
  const currentLevelXp = getTotalXpForLevel(currentLevel);
  const nextLevelXp = getTotalXpForLevel(currentLevel + 1);
  return (xp - currentLevelXp) / (nextLevelXp - currentLevelXp);
};

// Returns absolute XP points needed to reach the next level
export const getXPToNext = (xp: number) => {
  const currentLevel = getLevel(xp);
  return getTotalXpForLevel(currentLevel + 1) - xp;
};
