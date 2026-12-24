import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { reportVisit } from '../../lib/visits'

export default function VisitTracker() {
  const { pathname } = useLocation()

  useEffect(() => {
    void reportVisit(pathname)
  }, [pathname])

  return null
}
