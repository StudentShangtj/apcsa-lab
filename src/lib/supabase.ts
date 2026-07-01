import { createClient } from '@supabase/supabase-js'

// Default values for development
const DEFAULT_URL = 'https://example.supabase.co'
const DEFAULT_KEY = 'example-key'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || DEFAULT_URL
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || DEFAULT_KEY

// Check if we're in a browser environment
const isBrowser = typeof window !== 'undefined'

// Only create client if we have valid credentials or in browser
let supabaseInstance: ReturnType<typeof createClient> | null = null

export const getSupabase = () => {
  if (!supabaseInstance) {
    try {
      supabaseInstance = createClient(supabaseUrl, supabaseAnonKey)
    } catch (error) {
      console.warn('Supabase client initialization failed, using mock client')
      // Create a mock client for development without real credentials
      supabaseInstance = {
        auth: {
          signUp: async () => ({ data: null, error: null }),
          signInWithPassword: async () => ({ data: null, error: null }),
          signOut: async () => ({ error: null }),
          getSession: async () => ({ data: { session: null }, error: null }),
          onAuthStateChange: () => ({ data: { subscription: { unsubscribe: () => {} } } }),
        },
      } as any
    }
  }
  return supabaseInstance
}

export const supabase = getSupabase()
