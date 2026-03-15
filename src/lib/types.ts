export interface Profile {
  id: string;
  display_name: string;
  avatar: string;
  total_xp: number;
  coins: number;
  current_streak: number;
  last_active_date: string;
  created_at: string;
}

export interface Task {
  id: string;
  user_id: string;
  title: string;
  category: string;
  xp_reward: number;
  coin_reward: number;
  completed: boolean;
  completed_at: string | null;
  created_at: string;
}

export interface Reward {
  id: string;
  user_id: string;
  title: string;
  coin_cost: number;
  emoji: string;
  created_at: string;
}

export interface Redemption {
  id: string;
  user_id: string;
  reward_id: string;
  redeemed_at: string;
}
