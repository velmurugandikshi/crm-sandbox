import { CssBaseline, ThemeProvider } from '@mui/material'
import { AppRouter } from './routes/AppRouter'
import { crmTheme } from './theme'

function App() {
  return (
    <ThemeProvider theme={crmTheme}>
      <CssBaseline />
      <AppRouter />
    </ThemeProvider>
  )
}

export default App
