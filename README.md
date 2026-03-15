# LifeRPG ⚔️

LifeRPG is a gamified productivity web application that turns your daily tasks and chores into a role-playing game. Create real-world objectives, earn XP, level up your character, maintain streaks, and spend your hard-earned gold coins on custom rewards.

## ✨ Features

- **Character Selection**: Choose from 8 unique avatars (Knight, Mage, Rogue, etc.) when you create an account.
- **Quest Log (Tasks)**: Add tasks with custom XP and Coin values based on their difficulty.
- **Progressive Leveling**: A dynamic RPG leveling system where each subsequent level requires more XP to achieve.
- **Custom Rewards**: Spend your coins in the shop on custom rewards that you define (e.g., "Watch a movie", "Buy a coffee").
- **Global & Class Leaderboards**: Compete against everyone globally, or filter the leaderboard to only show players of your specific class!
- **Sleek UI/UX**: Aesthetic dark/light mode interface with premium shimmering skeleton loaders, smooth animations, and a fully responsive design.

## 🛠️ Tech Stack

- **Frontend:** [Next.js 14](https://nextjs.org/) (App Router)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **Icons:** [Lucide React](https://lucide.dev/)
- **Backend & Auth:** [Supabase](https://supabase.com/) (PostgreSQL & GoTrue)
- **Deployment:** Vercel

## 🚀 Getting Started Locally

### Prerequisites
- Node.js 18+
- npm or yarn
- A [Supabase](https://supabase.com/) account (free tier works perfectly)

### 1. Clone the repository
```bash
git clone https://github.com/YOUR_USERNAME/liferpg.git
cd liferpg
```

### 2. Install dependencies
```bash
npm install
```

### 3. Configure Supabase
1. Create a new project in Supabase.
2. Run the provided SQL setup script (see below) in the Supabase **SQL Editor** to create the necessary tables and Row Level Security (RLS) policies.
3. Grab your Project URL and Anon Key from your Project Settings -> API.

### 4. Setup Environment Variables
Create a `.env.local` file in the root directory:
```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### 5. Run the Development Server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## 🗄️ Database Schema

Run this entirely in your Supabase SQL Editor to instantly set up the backend logic:

```sql
-- profiles
create table profiles (
  id uuid primary key references auth.users,
  display_name text,
  avatar text,
  total_xp integer default 0,
  coins integer default 0,
  current_streak integer default 0,
  last_active_date date,
  created_at timestamptz default now()
);
alter table profiles enable row level security;
create policy "own profile" on profiles for all using (auth.uid() = id);

-- Allow anyone to read all profiles (required for Leaderboard)
create policy "Public Profiles" on profiles for select using (true);

-- tasks
create table tasks (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references profiles,
  title text,
  category text,
  xp_reward integer,
  coin_reward integer,
  completed boolean default false,
  completed_at timestamptz,
  created_at timestamptz default now()
);
alter table tasks enable row level security;
create policy "own tasks" on tasks for all using (auth.uid() = user_id);

-- rewards
create table rewards (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references profiles,
  title text,
  coin_cost integer,
  emoji text,
  created_at timestamptz default now()
);
alter table rewards enable row level security;
create policy "own rewards" on rewards for all using (auth.uid() = user_id);

-- redemptions
create table redemptions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references profiles,
  reward_id uuid references rewards,
  redeemed_at timestamptz default now()
);
alter table redemptions enable row level security;
create policy "own redemptions" on redemptions for all using (auth.uid() = user_id);
```

## 📜 License
This project is open-source and available under the MIT License.
