import { Add, ChevronLeft, ChevronRight, ExpandLess, ExpandMore } from '@mui/icons-material'
import { Box, Button, Collapse, Divider, Drawer, IconButton, List, ListItemButton, ListItemIcon, ListItemText, Tooltip, Typography, useMediaQuery } from '@mui/material'
import { useState } from 'react'
import { NavLink, useLocation, useNavigate } from 'react-router-dom'
import { navigationSections } from '../data/navigation'

export const SIDEBAR_WIDTH = 240
export const SIDEBAR_COLLAPSED_WIDTH = 72

function Brand({ collapsed, onToggle }) {
  return <Box sx={{ height: 56, px: collapsed ? 1.5 : 2, display: 'flex', alignItems: 'center', gap: 1, color: 'white' }}>
    <Box sx={{ width: 28, height: 28, bgcolor: 'common.white', color: 'primary.main', borderRadius: '5px', display: 'grid', placeItems: 'center', fontWeight: 900, flexShrink: 0 }}>N</Box>
    {!collapsed && <Typography variant="h6" sx={{ flex: 1, color: 'white', fontSize: 13 }}>Nexus CRM</Typography>}
    <IconButton onClick={onToggle} aria-label="Collapse sidebar" sx={{ color: '#94A3B8', display: { xs: 'none', md: 'inline-flex' } }}>{collapsed ? <ChevronRight /> : <ChevronLeft />}</IconButton>
  </Box>
}

function SidebarContent({ collapsed, onToggle, onClose }) {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const [openMenus, setOpenMenus] = useState(() => {
    const active = navigationSections.flatMap((section) => section.items).find((item) => item.children?.some((entry) => pathname.startsWith(entry.path)))
    return active ? { [active.label]: true } : {}
  })
  const toggleMenu = (label) => setOpenMenus((current) => ({ ...current, [label]: !current[label] }))

  return <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column', bgcolor: '#111827', color: '#CBD5E1' }}>
    <Brand collapsed={collapsed} onToggle={onToggle} /><Divider sx={{ borderColor: 'rgba(255,255,255,.08)' }} />
    <Box sx={{ p: collapsed ? 1.25 : 1.5 }}><Tooltip title={collapsed ? 'Create New' : ''} placement="right"><Button fullWidth variant="contained" startIcon={<Add />} onClick={() => { navigate('/activities/create'); onClose() }} sx={{ minWidth: 0, px: collapsed ? 0 : 1.5, '& .MuiButton-startIcon': { mr: collapsed ? 0 : 1 } }}>{collapsed ? '' : 'Create New'}</Button></Tooltip></Box>
    <Box component="nav" aria-label="Primary navigation" sx={{ px: 1, pb: 2, overflowY: 'auto', overflowX: 'hidden', flex: 1 }}>
      {navigationSections.map((section) => <Box key={section.label} sx={{ mb: 1.25 }}>
        {!collapsed && <Typography variant="overline" sx={{ display: 'block', px: 1.25, py: .5, color: '#64748B' }}>{section.label}</Typography>}
        <List disablePadding>{section.items.map(({ label, path, icon: Icon, children }) => {
          const selected = children ? children.some((entry) => pathname.startsWith(entry.path)) : pathname === path || (path !== '/dashboard' && pathname.startsWith(`${path}/`))
          const open = openMenus[label]
          const item = <ListItemButton onClick={() => { if (children && !collapsed) toggleMenu(label); else { navigate(path); onClose() } }} selected={selected} sx={{ minHeight: 36, px: collapsed ? 1.9 : 1.25, mb: .25, borderRadius: '6px', color: selected ? '#FFF' : '#A8B3C4', '&:hover': { bgcolor: '#1F2937' }, '&.Mui-selected': { bgcolor: '#273449' }, '&.Mui-selected:hover': { bgcolor: '#273449' } }}>
            <ListItemIcon sx={{ minWidth: collapsed ? 0 : 32, color: 'inherit' }}><Icon sx={{ fontSize: 17 }} /></ListItemIcon>{!collapsed && <ListItemText primary={label} primaryTypographyProps={{ fontSize: 11.5, fontWeight: selected ? 700 : 500 }} />}{children && !collapsed && (open ? <ExpandLess sx={{ fontSize: 16 }} /> : <ExpandMore sx={{ fontSize: 16 }} />)}
          </ListItemButton>
          return <Box key={label}><Tooltip title={collapsed ? label : ''} placement="right">{item}</Tooltip>{children && !collapsed && <Collapse in={open} timeout="auto" unmountOnExit><List disablePadding sx={{ ml: 2.25, pl: 1, borderLeft: '1px solid rgba(255,255,255,.1)' }}>{children.map((entry) => <ListItemButton key={entry.path} component={NavLink} to={entry.path} onClick={onClose} selected={pathname === entry.path} sx={{ minHeight: 31, px: 1, mb: .15, borderRadius: '5px', color: '#94A3B8', '&.Mui-selected': { color: '#FFF', bgcolor: '#273449' } }}><ListItemText primary={entry.label} primaryTypographyProps={{ fontSize: 10.5, noWrap: true }} /></ListItemButton>)}</List></Collapse>}</Box>
        })}</List>
      </Box>)}
    </Box>
  </Box>
}

export function Sidebar({ mobileOpen, collapsed, onToggle, onClose }) {
  const desktop = useMediaQuery((theme) => theme.breakpoints.up('md'))
  const width = collapsed ? SIDEBAR_COLLAPSED_WIDTH : SIDEBAR_WIDTH
  return <Drawer variant={desktop ? 'permanent' : 'temporary'} open={desktop || mobileOpen} onClose={onClose} ModalProps={{ keepMounted: true }} sx={{ width: { md: width }, flexShrink: 0, transition: 'width .2s', '& .MuiDrawer-paper': { width: desktop ? width : SIDEBAR_WIDTH, bgcolor: '#111827', border: 0, transition: 'width .2s' } }}><SidebarContent collapsed={desktop && collapsed} onToggle={onToggle} onClose={onClose} /></Drawer>
}

