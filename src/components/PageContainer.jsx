import { Box } from '@mui/material'

export function PageContainer({ children, sx, ...props }) {
  return <Box component="main" sx={{ width: '100%', maxWidth: 1680, mx: 'auto', px: { xs: 1.5, sm: 2, lg: 2.5 }, py: { xs: 1.5, sm: 2 }, ...sx }} {...props}>{children}</Box>
}
