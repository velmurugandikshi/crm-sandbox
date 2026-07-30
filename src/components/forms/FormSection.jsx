import { Box, Divider, Typography } from '@mui/material'

export function FormSection({ title, description, children }) {
  return (
    <Box>
      <Box sx={{ mb: 2.25 }}><Typography variant="h5">{title}</Typography>{description && <Typography variant="body2" color="text.secondary" sx={{ mt: .35 }}>{description}</Typography>}</Box>
      <Divider sx={{ mb: 2.5 }} />
      {children}
    </Box>
  )
}
