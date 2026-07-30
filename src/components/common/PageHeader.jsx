import { Box, Stack, Typography } from '@mui/material'

export function PageHeader({ eyebrow, title, subtitle, actions }) {
  return <Stack direction={{ xs: 'column', sm: 'row' }} justifyContent="space-between" alignItems={{ xs: 'flex-start', sm: 'center' }} spacing={1.5} sx={{ mb: 1.75 }}>
    <Box>{eyebrow && <Typography variant="overline" color="primary.main">{eyebrow}</Typography>}<Typography component="h1" variant="h1">{title}</Typography>{subtitle && <Typography variant="body2" color="text.secondary" sx={{ mt: .3 }}>{subtitle}</Typography>}</Box>
    {actions && <Stack direction="row" spacing={.75} flexWrap="wrap" useFlexGap>{actions}</Stack>}
  </Stack>


