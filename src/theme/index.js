import { alpha, createTheme } from '@mui/material/styles'

const colors = { primary: '#2563EB', primaryHover: '#1D4ED8', secondary: '#3B82F6', success: '#10B981', warning: '#F59E0B', danger: '#EF4444', purple: '#8B5CF6', sidebar: '#111827', sidebarHover: '#1F2937', sidebarActive: '#273449', topbar: '#0F172A', background: '#F4F6F9', surface: '#FFFFFF', text: '#111827', secondaryText: '#64748B', muted: '#94A3B8', border: '#E2E8F0', softBorder: '#EEF2F7' }

export const crmTheme = createTheme({
  palette: { mode: 'light', primary: { main: colors.primary, dark: colors.primaryHover }, secondary: { main: colors.secondary }, success: { main: colors.success }, warning: { main: colors.warning }, error: { main: colors.danger }, background: { default: colors.background, paper: colors.surface }, text: { primary: colors.text, secondary: colors.secondaryText }, divider: colors.border },
  shape: { borderRadius: 10 },
  typography: {
    fontFamily: 'Inter, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
    h1: { fontSize: '1.5rem', lineHeight: 1.25, fontWeight: 750, letterSpacing: '-.025em' },
    h2: { fontSize: '1.5rem', lineHeight: 1.25, fontWeight: 750, letterSpacing: '-.025em' },
    h3: { fontSize: '1.125rem', fontWeight: 700 }, h4: { fontSize: '1rem', fontWeight: 700 }, h5: { fontSize: '1rem', fontWeight: 700 }, h6: { fontSize: '.8125rem', fontWeight: 700 },
    body1: { fontSize: '.875rem', lineHeight: 1.5 }, body2: { fontSize: '.8125rem', lineHeight: 1.45 }, caption: { fontSize: '.6875rem', lineHeight: 1.4 }, button: { fontSize: '.75rem', fontWeight: 700, textTransform: 'none' }, overline: { fontSize: '.625rem', fontWeight: 700, letterSpacing: '.09em' },
  },
  components: {
    MuiCssBaseline: { styleOverrides: { body: { backgroundColor: colors.background }, '::selection': { backgroundColor: alpha(colors.primary, .18) }, '*': { scrollbarWidth: 'thin', scrollbarColor: `${colors.muted} transparent` } } },
    MuiPaper: { defaultProps: { elevation: 0 }, styleOverrides: { root: { backgroundImage: 'none', border: `1px solid ${colors.border}` } } },
    MuiCard: { styleOverrides: { root: { border: `1px solid ${colors.border}`, borderRadius: 10, boxShadow: '0 1px 3px rgba(15,23,42,.04)' } } },
    MuiCardContent: { styleOverrides: { root: { padding: 16, '&:last-child': { paddingBottom: 16 } } } },
    MuiButton: { defaultProps: { disableElevation: true, size: 'small' }, styleOverrides: { root: { borderRadius: 8, minHeight: 34, paddingInline: 12 }, containedPrimary: { '&:hover': { backgroundColor: colors.primaryHover } } } },
    MuiIconButton: { defaultProps: { size: 'small' }, styleOverrides: { root: { borderRadius: 7 } } },
    MuiOutlinedInput: { styleOverrides: { root: { minHeight: 36, borderRadius: 7, backgroundColor: colors.surface, fontSize: 13, '& .MuiOutlinedInput-notchedOutline': { borderColor: colors.border } }, input: { padding: '8px 10px' } } },
    MuiInputLabel: { styleOverrides: { root: { fontSize: 13 } } },
    MuiFormHelperText: { styleOverrides: { root: { fontSize: 10 } } },
    MuiChip: { styleOverrides: { root: { borderRadius: 999, height: 24, fontSize: 10, fontWeight: 700 } } },
    MuiTooltip: { defaultProps: { arrow: true } },
    MuiDialog: { styleOverrides: { paper: { borderRadius: 10 } } },
    MuiDrawer: { styleOverrides: { paper: { borderRadius: 0 } } },
    MuiMenu: { styleOverrides: { paper: { borderRadius: 8, boxShadow: '0 8px 24px rgba(15,23,42,.12)' } } },
  },
  custom: { colors, layout: { sidebar: 240, sidebarCollapsed: 72, header: 56 }, shadows: { card: '0 1px 3px rgba(15,23,42,.04)', floating: '0 8px 24px rgba(15,23,42,.12)' } },
})
