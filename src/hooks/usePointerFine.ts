import { useEffect, useState } from 'react'

// Cursor-tracking effects (magnetic, tilt, spotlight) only make sense with a mouse.
export function usePointerFine() {
  const [fine, setFine] = useState(() => window.matchMedia('(pointer: fine)').matches)

  useEffect(() => {
    const query = window.matchMedia('(pointer: fine)')
    const onChange = () => setFine(query.matches)
    query.addEventListener('change', onChange)
    return () => query.removeEventListener('change', onChange)
  }, [])

  return fine
}
