import { createServerClient, type CookieOptions } from '@supabase/ssr'
import { cookies } from 'next/headers'

const isMockEnv = !process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL.includes('placeholder-project.supabase.co')

export function createClient() {
  const cookieStore = cookies()

  if (isMockEnv) {
    return {
      auth: {
        getUser: async () => {
          const authCookie = cookieStore.get('liferpg_mock_auth')
          if (authCookie?.value === 'true') {
             return { data: { user: { id: 'mock-user-123', email: 'hero@liferpg.local' } } }
          }
          return { data: { user: null } }
        }
      }
    } as any
  }

  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        get(name: string) {
          return cookieStore.get(name)?.value
        },
        set(name: string, value: string, options: CookieOptions) {
          try {
            cookieStore.set({ name, value, ...options })
          } catch (error) {
          }
        },
        remove(name: string, options: CookieOptions) {
          try {
            cookieStore.set({ name, value: '', ...options })
          } catch (error) {
          }
        },
      },
    }
  )
}
