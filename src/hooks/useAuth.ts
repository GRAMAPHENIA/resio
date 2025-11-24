'use client'

import { useState, useEffect } from 'react'
import { User } from '@supabase/supabase-js'
import { createClient } from '@/lib/supabase/client'
import { authLogger } from '@/lib/logger'

export function useAuth() {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const supabase = createClient()

  useEffect(() => {
    const getUser = async () => {
      try {
        const { data: { user }, error } = await supabase.auth.getUser()
        
        if (error) {
          authLogger.error('Error getting user', error)
          setUser(null)
        } else {
          authLogger.debug('User loaded', { userId: user?.id })
          setUser(user)
        }
      } catch (error) {
        authLogger.error('Unexpected error getting user', error)
        setUser(null)
      } finally {
        setLoading(false)
      }
    }

    getUser()

    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        authLogger.debug('Auth state changed', { event, userId: session?.user?.id })
        setUser(session?.user ?? null)
        setLoading(false)
      }
    )

    return () => {
      authLogger.debug('Unsubscribing from auth changes')
      subscription.unsubscribe()
    }
  }, [supabase.auth])

  return { user, loading }
}