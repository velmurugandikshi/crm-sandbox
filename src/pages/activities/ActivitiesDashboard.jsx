import {
  AccessTimeOutlined,
  ArrowForward,
  AutoAwesomeOutlined,
  CalendarMonthOutlined,
  CallOutlined,
  TaskAltOutlined,
  DescriptionOutlined,
  EventAvailableOutlined,
  GroupsOutlined,
  LocationOnOutlined,
  MoreTimeOutlined,
  NotificationsActiveOutlined,
  ScheduleOutlined,
  TrendingUpOutlined,
  VideoCallOutlined,
} from '@mui/icons-material'
import {
  Avatar,
  Box,
  Button,
  Chip,
  Divider,
  IconButton,
  LinearProgress,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  Stack,
  Typography,
  useTheme,
} from '@mui/material'
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { Link as RouterLink } from 'react-router-dom'
import { DashboardCard, StatCard } from '../../components'
import { activityTrend, notifications, recommendations, teamPerformance, upcomingActivities } from '../../data/activitiesDashboard'

const kpis = [
  { label: 'Activities Today', value: '24', change: '+12.5%', icon: EventAvailableOutlined },
  { label: 'Completed', value: '18', change: '+8.2%', icon: TaskAltOutlined, color: '#059669', tint: 'rgba(5, 150, 105, .10)' },
  { label: 'Upcoming', value: '37', change: '+4.6%', icon: ScheduleOutlined, color: '#4F46E5', tint: 'rgba(79, 70, 229, .10)' },
  { label: 'Overdue', value: '5', change: '-16.7%', icon: MoreTimeOutlined, color: '#DC2626', tint: 'rgba(220, 38, 38, .09)' },
  { label: 'Calls Logged', value: '42', change: '+18.4%', icon: CallOutlined, color: '#0284C7', tint: 'rgba(2, 132, 199, .10)' },
  { label: 'Meetings', value: '16', change: '+6.3%', icon: GroupsOutlined, color: '#7C3AED', tint: 'rgba(124, 58, 237, .10)' },
  { label: 'Avg. Response', value: '1.8h', change: '-9.5%', icon: AccessTimeOutlined, color: '#D97706', tint: 'rgba(217, 119, 6, .10)' },
  { label: 'Team Completion', value: '84%', change: '+5.1%', icon: TrendingUpOutlined, color: '#0F766E', tint: 'rgba(15, 118, 110, .10)' },
]

const activityIcons = { call: CallOutlined, document: DescriptionOutlined, visit: LocationOnOutlined, meeting: VideoCallOutlined }
const calendarDays = Array.from({ length: 35 }, (_, index) => index - 2)
const weekDays = ['S', 'M', 'T', 'W', 'T', 'F', 'S']

function ChartTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null
  return <Box sx={{ bgcolor: 'background.paper', border: '1px solid', borderColor: 'divider', borderRadius: '10px', boxShadow: 3, p: 1.25 }}>
    <Typography variant="caption" fontWeight={700}>{label}</Typography>
    {payload.map((entry) => <Typography key={entry.dataKey} variant="caption" display="block" sx={{ color: entry.color, textTransform: 'capitalize' }}>{entry.dataKey}: {entry.value}</Typography>)}
  </Box>
}

function CalendarWidget() {
  return <DashboardCard title="Calendar" subtitle="July 2026" action={<Button size="small" endIcon={<ArrowForward />}>View all</Button>}>
    <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', textAlign: 'center', gap: .5 }}>
      {weekDays.map((day, index) => <Typography key={`${day}-${index}`} variant="caption" color="text.secondary" fontWeight={700}>{day}</Typography>)}
      {calendarDays.map((day, index) => {
        const valid = day > 0 && day <= 31
        const active = day === 30
        const event = [3, 8, 14, 21, 25].includes(day)
        return <Box key={index} sx={{ height: 34, borderRadius: '9px', display: 'grid', placeItems: 'center', position: 'relative', bgcolor: active ? 'primary.main' : 'transparent', color: active ? 'common.white' : valid ? 'text.primary' : 'transparent', fontSize: 12, fontWeight: active ? 700 : 500 }}>
          {valid ? day : '0'}
          {event && <Box sx={{ position: 'absolute', bottom: 3, width: 3, height: 3, borderRadius: '50%', bgcolor: active ? 'common.white' : 'secondary.main' }} />}
        </Box>
      })}
    </Box>
    <Divider sx={{ my: 2 }} />
    <Stack direction="row" spacing={1.25} alignItems="center">
      <Box sx={{ width: 4, height: 38, bgcolor: 'secondary.main', borderRadius: 4 }} />
      <Box sx={{ minWidth: 0 }}><Typography variant="body2" fontWeight={700} noWrap>Pipeline sync</Typography><Typography variant="caption" color="text.secondary">2:00 PM · 30 min</Typography></Box>
    </Stack>
  </DashboardCard>
}

export default function ActivitiesDashboard() {
  const theme = useTheme()
  return <Box>
    <Stack direction={{ xs: 'column', sm: 'row' }} justifyContent="space-between" alignItems={{ xs: 'flex-start', sm: 'center' }} spacing={2} sx={{ mb: 3 }}>
      <Box><Typography component="h1" variant="h2">Activities Dashboard</Typography><Typography color="text.secondary" sx={{ mt: .5 }}>Monitor your team's momentum and next best actions.</Typography></Box>
      <Stack direction="row" spacing={1}><Button variant="outlined" startIcon={<CalendarMonthOutlined />}>This week</Button><Button component={RouterLink} to="/activities/create" variant="contained" startIcon={<MoreTimeOutlined />}>Add activity</Button></Stack>
    </Stack>

    <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', lg: 'repeat(4, 1fr)' }, gap: 2, mb: 2 }}>
      {kpis.map((kpi) => <StatCard key={kpi.label} {...kpi} />)}
    </Box>

    <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', lg: 'minmax(0, 2fr) minmax(280px, .85fr)' }, gap: 2, mb: 2 }}>
      <DashboardCard title="Activity Timeline" subtitle="Scheduled vs completed activities over the last 7 days">
        <Box sx={{ height: 290, mx: { xs: -1.5, sm: 0 } }}>
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={activityTrend} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
              <defs><linearGradient id="completedFill" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor={theme.palette.primary.main} stopOpacity={.24} /><stop offset="95%" stopColor={theme.palette.primary.main} stopOpacity={0} /></linearGradient></defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={theme.palette.divider} />
              <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: theme.palette.text.secondary, fontSize: 12 }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fill: theme.palette.text.secondary, fontSize: 12 }} />
              <Tooltip content={<ChartTooltip />} /><Legend iconType="circle" iconSize={7} wrapperStyle={{ fontSize: 12 }} />
              <Area type="monotone" dataKey="scheduled" stroke={theme.palette.secondary.main} strokeWidth={2} fill="transparent" strokeDasharray="5 5" />
              <Area type="monotone" dataKey="completed" stroke={theme.palette.primary.main} strokeWidth={3} fill="url(#completedFill)" />
            </AreaChart>
          </ResponsiveContainer>
        </Box>
      </DashboardCard>
      <CalendarWidget />
    </Box>

    <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', lg: 'minmax(0, 1.35fr) minmax(0, 1fr)' }, gap: 2, mb: 2 }}>
      <DashboardCard title="Team Performance" subtitle="Activity completion rate by owner">
        <Box sx={{ height: 260 }}><ResponsiveContainer width="100%" height="100%"><BarChart data={teamPerformance} layout="vertical" margin={{ left: 8, right: 16 }}><CartesianGrid horizontal={false} strokeDasharray="3 3" stroke={theme.palette.divider} /><XAxis type="number" domain={[0, 100]} hide /><YAxis type="category" dataKey="name" axisLine={false} tickLine={false} width={58} tick={{ fill: theme.palette.text.secondary, fontSize: 12 }} /><Tooltip content={<ChartTooltip />} /><Bar dataKey="completed" fill={theme.palette.primary.main} radius={[0, 8, 8, 0]} barSize={18} /></BarChart></ResponsiveContainer></Box>
      </DashboardCard>
      <DashboardCard title="Upcoming Activities" subtitle="Your next scheduled touchpoints" action={<Button size="small">View all</Button>} contentSx={{ pb: '10px !important' }}>
        <List disablePadding>{upcomingActivities.map((activity, index) => {
          const Icon = activityIcons[activity.type]
          return <Box key={activity.title}><ListItem disableGutters sx={{ py: 1.15 }}><ListItemAvatar sx={{ minWidth: 46 }}><Avatar variant="rounded" sx={{ width: 36, height: 36, bgcolor: 'rgba(37, 99, 235, .09)', color: 'primary.main' }}><Icon sx={{ fontSize: 18 }} /></Avatar></ListItemAvatar><ListItemText primary={activity.title} secondary={activity.account} primaryTypographyProps={{ variant: 'body2', fontWeight: 700, noWrap: true }} secondaryTypographyProps={{ variant: 'caption', noWrap: true }} /><Stack alignItems="flex-end" spacing={.5}><Typography variant="caption" color="text.secondary" noWrap>{activity.time}</Typography><Chip size="small" label={activity.priority} sx={{ height: 20, fontSize: 10, bgcolor: 'rgba(79, 70, 229, .08)', color: 'secondary.main' }} /></Stack></ListItem>{index < upcomingActivities.length - 1 && <Divider />}</Box>
        })}</List>
      </DashboardCard>
    </Box>

    <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', lg: 'minmax(0, .9fr) minmax(0, 1.35fr)' }, gap: 2 }}>
      <DashboardCard title="Notifications" subtitle="Recent activity updates" action={<IconButton size="small"><NotificationsActiveOutlined fontSize="small" /></IconButton>}>
        <Stack divider={<Divider flexItem />} spacing={0}>{notifications.map((item) => <Stack key={item.title} direction="row" spacing={1.5} sx={{ py: 1.35, '&:first-of-type': { pt: 0 } }}><Box sx={{ mt: .7, width: 8, height: 8, borderRadius: '50%', bgcolor: `${item.tone}.main`, flexShrink: 0 }} /><Box><Typography variant="body2" fontWeight={700}>{item.title}</Typography><Typography variant="caption" color="text.secondary">{item.detail}</Typography></Box></Stack>)}</Stack>
      </DashboardCard>
      <DashboardCard title="AI Recommendations" subtitle="Suggested actions based on recent account signals" action={<Chip icon={<AutoAwesomeOutlined />} label="AI powered" size="small" color="secondary" variant="outlined" />}>
        <Stack spacing={1.25}>{recommendations.map((item, index) => <Box key={item.title} sx={{ p: 1.5, borderRadius: '12px', bgcolor: index === 0 ? 'rgba(37, 99, 235, .06)' : 'background.default', border: '1px solid', borderColor: index === 0 ? 'rgba(37, 99, 235, .15)' : 'divider' }}><Stack direction="row" justifyContent="space-between" spacing={2}><Box><Typography variant="body2" fontWeight={700}>{item.title}</Typography><Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: .35 }}>{item.detail}</Typography></Box><Chip label={item.impact} size="small" sx={{ flexShrink: 0, height: 22, fontSize: 10, bgcolor: 'background.paper' }} /></Stack>{index === 0 && <LinearProgress variant="determinate" value={82} sx={{ mt: 1.25, height: 4, borderRadius: 4 }} />}</Box>)}</Stack>
      </DashboardCard>
    </Box>
  </Box>
}



