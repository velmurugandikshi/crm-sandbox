import { MoreHoriz } from '@mui/icons-material'
import { Box, Card, CardContent, IconButton, Stack, Typography } from '@mui/material'

export function DashboardCard({ title, subtitle, action, children, sx, contentSx }) {
  return (
    <Card sx={{ height: '100%', ...sx }}>
      <CardContent sx={{ p: { xs: 2, sm: 2.5 }, '&:last-child': { pb: { xs: 2, sm: 2.5 } }, ...contentSx }}>
        <Stack direction="row" justifyContent="space-between" alignItems="flex-start" spacing={2} sx={{ mb: 2.25 }}>
          <Box>
            <Typography variant="h5">{title}</Typography>
            {subtitle && <Typography variant="body2" color="text.secondary" sx={{ mt: .35 }}>{subtitle}</Typography>}
          </Box>
          {action || <IconButton size="small" aria-label={`More ${title} options`}><MoreHoriz /></IconButton>}
        </Stack>
        {children}
      </CardContent>
    </Card>
  )
}
