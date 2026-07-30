import { Box, Typography } from '@mui/material'

export function BrandLogo() {
  return <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25, minWidth: 0 }}>
    <Box aria-hidden="true" sx={{ width: 30, height: 30, borderRadius: '9px', bgcolor: 'primary.main', color: 'common.white', display: 'grid', placeItems: 'center', fontWeight: 800, fontSize: 14, flexShrink: 0 }}>N</Box>
    <Typography variant="h6" noWrap>Nexus CRM</Typography>
  </Box>
}
