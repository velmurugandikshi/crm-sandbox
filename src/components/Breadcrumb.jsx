import { ChevronRight, HomeOutlined } from '@mui/icons-material'
import { Breadcrumbs, Link, Typography } from '@mui/material'
import { Link as RouterLink, useLocation } from 'react-router-dom'

export function Breadcrumb() {
  const { pathname } = useLocation()
  const segments = pathname.split('/').filter(Boolean)
  return <Breadcrumbs aria-label="breadcrumb" separator={<ChevronRight sx={{ fontSize: 13 }} />} sx={{ '& .MuiBreadcrumbs-separator': { mx: .35 } }}>
    <Link component={RouterLink} to="/dashboard" underline="hover" sx={{ display: 'inline-flex', alignItems: 'center', gap: .4, fontSize: 10 }}><HomeOutlined sx={{ fontSize: 13 }} />Nexus</Link>
    {segments.map((segment, index) => { const to = `/${segments.slice(0, index + 1).join('/')}`; const label = segment.replaceAll('-', ' '); return index === segments.length - 1 ? <Typography key={to} sx={{ fontSize: 10, textTransform: 'capitalize', color: 'white !important', fontWeight: 700 }}>{label}</Typography> : <Link key={to} component={RouterLink} to={to} underline="hover" sx={{ fontSize: 10, textTransform: 'capitalize' }}>{label}</Link> })}
  </Breadcrumbs>
}
