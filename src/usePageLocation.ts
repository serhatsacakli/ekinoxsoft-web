import { useSyncExternalStore } from 'react'
import { useLocation } from 'react-router-dom'

const subscribe = () => () => {}

// Static HTML has no query string or fragment. Read both after hydration.
export function usePageLocation() {
  const location = useLocation()
  const ready = useSyncExternalStore(subscribe, () => true, () => false)
  return ready ? location : { ...location, search: '', hash: '' }
}
