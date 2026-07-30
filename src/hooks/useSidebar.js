import { useCallback, useState } from 'react'

export function useSidebar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [collapsed, setCollapsed] = useState(false)
  const closeSidebar = useCallback(() => setMobileOpen(false), [])
  const toggleSidebar = useCallback(() => setMobileOpen((open) => !open), [])
  const toggleCollapsed = useCallback(() => setCollapsed((value) => !value), [])
  return { mobileOpen, collapsed, closeSidebar, toggleSidebar, toggleCollapsed }
}
