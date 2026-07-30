import { Box, Card, CardContent, Stack, Typography } from '@mui/material'

export function StatCard({ label, value, change, icon: Icon, color = 'primary.main', tint = 'rgba(37, 99, 235, .09)' }) {
  const positive = !change?.startsWith('-')
  return (
    <Card sx={{ height: '100%' }}>
      <CardContent sx={{ p: 2.25, '&:last-child': { pb: 2.25 } }}>
        <Stack direction="row" alignItems="flex-start" justifyContent="space-between" spacing={1.5}>
          <Box sx={{ minWidth: 0 }}>
            <Typography variant="body2" color="text.secondary" noWrap>{label}</Typography>
            <Typography sx={{ mt: .75, fontSize: { xs: 24, xl: 27 }, lineHeight: 1.15, fontWeight: 750, letterSpacing: '-.03em' }}>{value}</Typography>
          </Box>
          <Box sx={{ width: 40, height: 40, borderRadius: '12px', bgcolor: tint, color, display: 'grid', placeItems: 'center', flexShrink: 0 }}><Icon sx={{ fontSize: 21 }} /></Box>
        </Stack>
        <Typography variant="caption" sx={{ display: 'block', mt: 1.25, color: positive ? 'success.main' : 'error.main', fontWeight: 700 }}>
          {change} <Box component="span" sx={{ color: 'text.secondary', fontWeight: 500 }}>vs last week</Box>
        </Typography>
      </CardContent>
    </Card>
  )
}
