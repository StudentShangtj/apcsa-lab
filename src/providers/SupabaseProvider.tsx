'use client'

import { createContext, useContext, useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import type { User, Session } from '@supabase/supabase-js'

// 创建 Auth Context
type AuthContextType = {
  user: User | null
  session: Session | null
  loading: boolean
  signOut: () => Promise<void>
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  session: null,
  loading: true,
  signOut: async () => {},
})

// Provider 组件
export function SupabaseProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [session, setSession] = useState<Session | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // 获取初始 session
    const init = async () => {
      try {
        if (!supabase) {
          throw new Error('Supabase 客户端未初始化')
        }
        const { data: { session } } = await supabase.auth.getSession()
        setSession(session)
        setUser(session?.user ?? null)
      } catch (error) {
        console.error('获取 session 失败:', error)
      } finally {
        setLoading(false)
      }
    }

    init()

    // 监听 auth 状态变化
    const authData = supabase?.auth?.onAuthStateChange(
      (_event, session) => {
        setSession(session)
        setUser(session?.user ?? null)
        setLoading(false)
      }
    )

    return () => {
      if (authData?.data?.subscription) {
        (authData as { data: { subscription: { unsubscribe: () => void } } }).data.subscription.unsubscribe()
      }
    }
  }, [])

  const signOut = async () => {
    if (!supabase) {
      throw new Error('Supabase 客户端未初始化')
    }
    await supabase.auth.signOut()
  }

  return (
    <AuthContext.Provider value={{ user, session, loading, signOut }}>
      {children}
    </AuthContext.Provider>
  )
}

// Hook 用于访问 context
export function useAuth() {
  return useContext(AuthContext)
}

// 同时也导出 supabase
export { supabase }
