import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'

const emptyProducts = []

export function useProducts(category, fallback = emptyProducts, limit, featuredOnly = false) {
  const [products, setProducts] = useState(fallback)
  const [loading, setLoading] = useState(Boolean(supabase))
  const [error, setError] = useState('')

  useEffect(() => {
    if (!supabase) {
      return
    }

    let active = true

    const loadProducts = async () => {
      setLoading(true)
      let query = supabase
        .from('products')
        .select('*')
        .eq('is_active', true)
        .order('created_at', { ascending: false })

      if (category) query = query.eq('category', category)
      if (featuredOnly) query = query.eq('is_featured', true)
      if (limit) query = query.limit(limit)

      const { data, error: queryError } = await query

      if (!active) return

      if (queryError) {
        setError(queryError.message)
        setProducts(fallback)
      } else {
        setProducts(data ?? [])
      }
      setLoading(false)
    }

    loadProducts()
    return () => {
      active = false
    }
  }, [category, fallback, limit, featuredOnly])

  return { products, loading, error }
}
