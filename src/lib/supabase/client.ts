import { createBrowserClient } from '@supabase/ssr'

const isMockEnv = !process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL.includes('placeholder-project.supabase.co')

export function createClient() {
  if (isMockEnv) {
    console.warn("Using Local Mock Supabase Client. Changes will not persist after reload.")
    return getMockClient()
  }

  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  )
}

function getMockClient(): any {
  let mockUser = { id: 'mock-user-123', email: 'hero@liferpg.local' }
  const getMockData = (key: string) => {
    if (typeof window !== 'undefined') {
      const data = localStorage.getItem(`liferpg_mock_${key}`)
      return data ? JSON.parse(data) : null
    }
    return null
  }
  const setMockData = (key: string, data: any) => {
    if (typeof window !== 'undefined') {
      localStorage.setItem(`liferpg_mock_${key}`, JSON.stringify(data))
    }
  }

  return {
    auth: {
      getUser: () => {
        const isAuth = typeof window !== 'undefined' ? 
          (localStorage.getItem('liferpg_mock_auth') === 'true' || document.cookie.includes('liferpg_mock_auth=true')) : false
        return Promise.resolve({ data: { user: isAuth ? { id: 'mock-user-123', email: 'hero@liferpg.local', user_metadata: { name: 'Hero' } } : null } })
      },
      signInWithPassword: () => {
        if (typeof window !== 'undefined') {
          localStorage.setItem('liferpg_mock_auth', 'true')
          document.cookie = "liferpg_mock_auth=true; path=/; max-age=31536000"
        }
        return Promise.resolve({ error: null })
      },
      signUp: () => {
        if (typeof window !== 'undefined') {
          localStorage.setItem('liferpg_mock_auth', 'true')
          document.cookie = "liferpg_mock_auth=true; path=/; max-age=31536000"
        }
        return Promise.resolve({ error: null })
      },
      signOut: () => {
        if (typeof window !== 'undefined') {
          localStorage.removeItem('liferpg_mock_auth')
          document.cookie = "liferpg_mock_auth=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT"
        }
        return Promise.resolve()
      }
    },
    from: (table: string) => {
      let dataList = getMockData(table) || []
      return {
        select: (columns?: string, options?: { count?: string, head?: boolean }) => {
          const promiseObj = Promise.resolve({ data: dataList, count: options?.count ? dataList.length : null, error: null }) as any
          
          promiseObj.eq = (field: string, value: any) => {
            const filtered = dataList.filter((item: any) => item[field] === value)
            const eqPromise = Promise.resolve({ data: filtered, count: options?.count ? filtered.length : null, error: null }) as any
            
            eqPromise.order = (orderField: string, orderOptions?: any) => {
              const sorted = [...filtered].sort((a, b) => {
                const valA = new Date(a[orderField]).getTime() || a[orderField]
                const valB = new Date(b[orderField]).getTime() || b[orderField]
                return orderOptions?.ascending ? valA - valB : valB - valA
              })
              return Promise.resolve({ data: sorted, error: null })
            }
            
            eqPromise.single = () => Promise.resolve({ data: filtered[0] || null, error: null })
            return eqPromise
          }
          
          promiseObj.order = () => Promise.resolve({ data: dataList, error: null })
          promiseObj.single = () => Promise.resolve({ data: dataList[0] || null, error: null })
          
          return promiseObj
        },
        insert: (rows: any[]) => {
          const newRows = rows.map(r => ({ ...r, id: r.id || Math.random().toString(), created_at: new Date().toISOString() }))
          dataList = [...dataList, ...newRows]
          setMockData(table, dataList)
          return {
            select: () => ({
              single: () => Promise.resolve({ data: newRows[0] }),
              then: (resolve: any) => resolve({ data: newRows })
            }),
            then: (resolve: any) => resolve({ data: newRows, error: null })
          }
        },
        update: (updates: any) => ({
          eq: (field: string, value: any) => {
            dataList = dataList.map((item: any) => item[field] === value ? { ...item, ...updates } : item)
            setMockData(table, dataList)
            return Promise.resolve({ data: null, error: null })
          }
        }),
      }
    }
  }
}
