import { HelpCenterOutlined, Menu as MenuIcon, NotificationsNoneOutlined, Search, SettingsOutlined } from '@mui/icons-material'
import { AppBar, Avatar, Badge, Box, Divider, IconButton, InputBase, ListItemIcon, Menu, MenuItem, Stack, Toolbar, Tooltip, Typography } from '@mui/material'
import { useState } from 'react'
import { useLocation } from 'react-router-dom'
import { Breadcrumb } from '../components'

export const TOPBAR_HEIGHT = 56

export function TopHeader({ onMenuClick }) {
  const { pathname } = useLocation()
  const [notificationsAnchor, setNotificationsAnchor] = useState(null)
  const [profileAnchor, setProfileAnchor] = useState(null)
  const title = pathname.split('/').filter(Boolean).slice(-1)[0]?.replaceAll('-', ' ') || 'dashboard'
  return <>
    <AppBar position="sticky" elevation={0} sx={{ height: TOPBAR_HEIGHT, bgcolor: '#0F172A', border: 0, borderRadius: 0 }}>
      <Toolbar sx={{ minHeight: `${TOPBAR_HEIGHT}px !important`, px: { xs: 1, sm: 2 } }}>
        <IconButton color="inherit" onClick={onMenuClick} aria-label="Open navigation" sx={{ display: { md: 'none' }, mr: .75 }}><MenuIcon /></IconButton>
        <Box sx={{ display: { xs: 'none', lg: 'block' }, minWidth: 220, '& a, & p': { color: '#94A3B8 !important' } }}><Breadcrumb /></Box>
        <Typography sx={{ display: { xs: 'block', lg: 'none' }, textTransform: 'capitalize', fontSize: 12, fontWeight: 700 }}>{title}</Typography>
        <Box sx={{ flex: 1 }} />
        <Box sx={{ width: { xs: 38, sm: 250, xl: 340 }, height: 32, px: 1, mr: 1, borderRadius: '16px', bgcolor: 'rgba(255,255,255,.08)', display: 'flex', alignItems: 'center', color: '#94A3B8' }}><Search sx={{ fontSize: 17, mr: { xs: 0, sm: .75 } }} /><InputBase placeholder="Search activities, customers..." inputProps={{ 'aria-label': 'Global search' }} sx={{ display: { xs: 'none', sm: 'block' }, flex: 1, color: 'white', fontSize: 11, '& input::placeholder': { color: '#94A3B8', opacity: 1 } }} /></Box>
        <Stack direction="row" spacing={.25}>
          <Tooltip title="Notifications"><IconButton color="inherit" onClick={(event) => setNotificationsAnchor(event.currentTarget)}><Badge variant="dot" color="error"><NotificationsNoneOutlined sx={{ fontSize: 18 }} /></Badge></IconButton></Tooltip>
          <Tooltip title="Settings"><IconButton color="inherit"><SettingsOutlined sx={{ fontSize: 18 }} /></IconButton></Tooltip>
          <Tooltip title="Help"><IconButton color="inherit" sx={{ display: { xs: 'none', sm: 'inline-flex' } }}><HelpCenterOutlined sx={{ fontSize: 18 }} /></IconButton></Tooltip>
          <Avatar onClick={(event) => setProfileAnchor(event.currentTarget)} sx={{ width: 28, height: 28, ml: .5, bgcolor: 'primary.main', fontSize: 10, fontWeight: 700, cursor: 'pointer' }}>JD</Avatar>
        </Stack>
      </Toolbar>
    </AppBar>
    <Menu anchorEl={notificationsAnchor} open={Boolean(notificationsAnchor)} onClose={() => setNotificationsAnchor(null)} PaperProps={{ sx: { width: 300, mt: 1 } }}>
      <Box sx={{ px: 1.5, py: 1 }}><Typography variant="h6">Notifications</Typography></Box><Divider />
      {['Proposal PR-204 approved', '3 follow-ups are overdue', 'New document shared with you'].map((item) => <MenuItem key={item} onClick={() => setNotificationsAnchor(null)} sx={{ py: 1.25, fontSize: 12 }}>{item}</MenuItem>)}
    </Menu>
    <Menu anchorEl={profileAnchor} open={Boolean(profileAnchor)} onClose={() => setProfileAnchor(null)} PaperProps={{ sx: { width: 190, mt: 1 } }}>
      <Box sx={{ px: 1.5, py: 1 }}><Typography variant="body2" fontWeight={700}>Jane Doe</Typography><Typography variant="caption" color="text.secondary">Sales Manager</Typography></Box><Divider />
      <MenuItem onClick={() => setProfileAnchor(null)}><ListItemIcon><SettingsOutlined fontSize="small" /></ListItemIcon>Profile settings</MenuItem><MenuItem onClick={() => setProfileAnchor(null)}>Sign out</MenuItem>
    </Menu>
  </>
}
