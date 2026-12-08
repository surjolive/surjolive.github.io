import { useEffect, useState } from 'react'
import { fetchCatalog } from '../services/catalog'

export default function useCatalog<T>(name: string) {
  const [data, setData] = useState<T | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  useEffect(() => {
    let active = true
    fetchCatalog<T>(name).then((value) => active && setData(value)).catch((reason) => active && setError(reason.message)).finally(() => active && setLoading(false))
    return () => { active = false }
  }, [name])
  return { data, loading, error }
}
