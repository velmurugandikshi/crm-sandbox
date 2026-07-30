import { Box } from '@mui/material'
import { Outlet } from 'react-router-dom'
import { PageContainer } from '../components'
import { useSidebar } from '../hooks/useSidebar'
import { Sidebar } from './Sidebar'
import { TopHeader } from './TopHeader'

export function AppLayout() {
  const { mobileOpen, collapsed, closeSidebar, toggleSidebar, toggleCollapsed } = useSidebar()
  return <Box sx={{ minHeight: '100vh', display: 'flex', bgcolor: 'background.default' }}>
    <Sidebar mobileOpen={mobileOpen} collapsed={collapsed} onToggle={toggleCollapsed} onClose={closeSidebar} />
    <Box sx={{ minWidth: 0, flex: 1, height: '100vh', overflow: 'auto' }}>
      <TopHeader onMenuClick={toggleSidebar} />
      <PageContainer><Outlet /></PageContainer>
    </Box>
  </Box>
}
