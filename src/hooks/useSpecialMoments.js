import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'

export function useSpecialMoments() {
  const [moments, setMoments] = useState([])
  const [loading, setLoading] = useState(Boolean(supabase))
  const [error, setError] = useState(
    supabase ? '' : 'Momen spesial belum dapat dimuat karena Supabase belum dikonfigurasi.',
  )

  useEffect(() => {
    if (!supabase) return

    let active = true

    const loadMoments = async () => {
      setLoading(true)
      setError('')

      try {
        const { data, error: queryError } = await supabase
          .from('special_moments')
          .select('*')
          .eq('is_active', true)
          .order('event_date', { ascending: false })
          .order('created_at', { ascending: false })

        if (queryError) throw queryError
        if (active) setMoments(data ?? [])
      } catch (loadError) {
        if (active) setError(loadError.message)
      } finally {
        if (active) setLoading(false)
      }
    }

    loadMoments()
    return () => {
      active = false
    }
  }, [])

  return { moments, loading, error }
}
