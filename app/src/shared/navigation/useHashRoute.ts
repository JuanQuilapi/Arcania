import { useEffect, useState } from 'react'
import { parseHashRoute, routeToHash, type AppRoute } from './hashRoute'

export function useHashRoute() {
  const [hash, setHash] = useState(() => window.location.hash)

  useEffect(() => {
    const updateHash = () => setHash(window.location.hash)
    window.addEventListener('hashchange', updateHash)
    return () => window.removeEventListener('hashchange', updateHash)
  }, [])

  const navigate = (route: AppRoute) => {
    const nextHash = routeToHash(route)
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash
    }
    setHash(nextHash)
  }

  return { route: parseHashRoute(hash), navigate }
}
