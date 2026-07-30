import { useMemo, useState } from 'react'
import {
  ArchiveOutlined,
  DeleteOutlineOutlined,
  DownloadOutlined,
  FilterList,
  MoreHoriz,
  Search,
  TaskAltOutlined,
} from '@mui/icons-material'
import {
  Alert,
  Avatar,
  Box,
  Button,
  Chip,
  FormControl,
  IconButton,
  InputAdornment,
  MenuItem,
  Paper,
  Select,
  Snackbar,
  Stack,
  TextField,
  Tooltip,
  Typography,
  useMediaQuery,
  useTheme,
} from '@mui/material'
import { DataGrid } from '@mui/x-data-grid'
import dayjs from 'dayjs'
import { Link as RouterLink } from 'react-router-dom'
import { allActivities } from '../data/allActivities'

const statusStyles = {
  Scheduled: { color: '#2563EB', backgroundColor: 'rgba(37, 99, 235, .09)' },
  Completed: { color: '#047857', backgroundColor: 'rgba(5, 150, 105, .10)' },
  'In Progress': { color: '#6D28D9', backgroundColor: 'rgba(124, 58, 237, .10)' },
  Overdue: { color: '#B91C1C', backgroundColor: 'rgba(220, 38, 38, .09)' },
  Cancelled: { color: '#4B5563', backgroundColor: 'rgba(107, 114, 128, .10)' },
}
const priorityStyles = {
  High: { color: '#B91C1C', dot: '#DC2626', backgroundColor: '#FEF2F2' },
  Medium: { color: '#B45309', dot: '#F59E0B', backgroundColor: '#FFFBEB' },
  Low: { color: '#047857', dot: '#10B981', backgroundColor: '#ECFDF5' },
}
const selectSx = { minWidth: 132, height: 40, bgcolor: 'background.paper', borderRadius: '10px', fontSize: 13, '& .MuiOutlinedInput-notchedOutline': { borderColor: 'divider' } }

function StatusChip({ value }) {
  return <Chip label={value} size="small" sx={{ height: 25, fontSize: 11, fontWeight: 700, ...statusStyles[value] }} />
}

function PriorityBadge({ value }) {
  const style = priorityStyles[value]
  return <Chip label={value} size="small" icon={<Box component="span" sx={{ width: 6, height: 6, borderRadius: '50%', bgcolor: style.dot }} />} sx={{ height: 25, fontSize: 11, fontWeight: 700, color: style.color, bgcolor: style.backgroundColor, '& .MuiChip-icon': { ml: 1 } }} />
}

export default function AllActivities() {
  const theme = useTheme()
  const tablet = useMediaQuery(theme.breakpoints.down('lg'))
  const mobile = useMediaQuery(theme.breakpoints.down('sm'))
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('All')
  const [type, setType] = useState('All')
  const [priority, setPriority] = useState('All')
  const [paginationModel, setPaginationModel] = useState({ page: 0, pageSize: 10 })
  const [selection, setSelection] = useState({ type: 'include', ids: new Set() })
  const [notice, setNotice] = useState('')

  const rows = useMemo(() => {
    const query = search.trim().toLowerCase()
    return allActivities.filter((row) => {
      const matchesQuery = !query || [row.title, row.account, row.owner.name, row.type].some((field) => field.toLowerCase().includes(query))
      return matchesQuery && (status === 'All' || row.status === status) && (type === 'All' || row.type === type) && (priority === 'All' || row.priority === priority)
    })
  }, [priority, search, status, type])

  const selectedCount = selection.type === 'exclude' ? rows.length - selection.ids.size : selection.ids.size
  const clearFilters = () => { setSearch(''); setStatus('All'); setType('All'); setPriority('All') }
  const runBulkAction = (action) => { setNotice(`${action} queued for ${selectedCount} ${selectedCount === 1 ? 'activity' : 'activities'}`); setSelection({ type: 'include', ids: new Set() }) }

  const columns = useMemo(() => [
    { field: 'title', headerName: 'Activity', minWidth: 230, flex: 1.3, renderCell: ({ row }) => <Box sx={{ py: 1, overflow: 'hidden' }}><Typography variant="body2" fontWeight={700} noWrap>{row.title}</Typography><Typography variant="caption" color="text.secondary" noWrap>{row.account}</Typography></Box> },
    { field: 'type', headerName: 'Type', width: 110 },
    { field: 'status', headerName: 'Status', width: 130, renderCell: ({ value }) => <StatusChip value={value} /> },
    { field: 'priority', headerName: 'Priority', width: 115, renderCell: ({ value }) => <PriorityBadge value={value} /> },
    { field: 'owner', headerName: 'Owner', width: 175, valueGetter: (value) => value.name, renderCell: ({ row }) => <Stack direction="row" alignItems="center" spacing={1}><Avatar sx={{ width: 28, height: 28, bgcolor: row.owner.color, fontSize: 10, fontWeight: 700 }}>{row.owner.initials}</Avatar><Typography variant="body2" noWrap>{row.owner.name}</Typography></Stack> },
    { field: 'dueDate', headerName: 'Due date', width: 165, type: 'dateTime', valueGetter: (value) => new Date(value), renderCell: ({ value }) => <Box><Typography variant="body2">{dayjs(value).format('MMM D, YYYY')}</Typography><Typography variant="caption" color="text.secondary">{dayjs(value).format('h:mm A')}</Typography></Box> },
    { field: 'actions', headerName: '', width: 54, sortable: false, filterable: false, disableColumnMenu: true, renderCell: () => <Tooltip title="Activity actions"><IconButton size="small"><MoreHoriz fontSize="small" /></IconButton></Tooltip> },
  ], [])

  return <Box>
    <Stack direction={{ xs: 'column', sm: 'row' }} justifyContent="space-between" alignItems={{ xs: 'flex-start', sm: 'center' }} spacing={2} sx={{ mb: 3 }}>
      <Box><Typography component="h1" variant="h2">All Activities</Typography><Typography color="text.secondary" sx={{ mt: .5 }}>View, organize, and manage every customer interaction.</Typography></Box>
      <Stack direction="row" spacing={1}><Button variant="outlined" startIcon={<DownloadOutlined />}>Export</Button><Button component={RouterLink} to="/activities/new" variant="contained" startIcon={<TaskAltOutlined />}>Add activity</Button></Stack>
    </Stack>

    <Paper sx={{ borderRadius: '16px', overflow: 'hidden', boxShadow: '0 6px 24px rgba(15, 23, 42, .06)' }}>
      <Box sx={{ p: 2, borderBottom: '1px solid', borderColor: 'divider' }}>
        <Stack direction={{ xs: 'column', md: 'row' }} spacing={1.25} alignItems={{ xs: 'stretch', md: 'center' }}>
          <TextField value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search activities, accounts, owners..." size="small" sx={{ minWidth: { md: 300 }, flex: 1 }} slotProps={{ input: { startAdornment: <InputAdornment position="start"><Search fontSize="small" /></InputAdornment> } }} />
          <Stack direction="row" spacing={1} sx={{ overflowX: 'auto', pb: { xs: .5, md: 0 } }}>
            <FormControl size="small"><Select value={status} onChange={(event) => setStatus(event.target.value)} displayEmpty startAdornment={<FilterList sx={{ mr: .75, fontSize: 17, color: 'text.secondary' }} />} sx={selectSx}>{['All', ...Object.keys(statusStyles)].map((item) => <MenuItem key={item} value={item}>{item === 'All' ? 'All statuses' : item}</MenuItem>)}</Select></FormControl>
            <FormControl size="small"><Select value={type} onChange={(event) => setType(event.target.value)} sx={selectSx}>{['All', 'Call', 'Meeting', 'Task', 'Visit', 'Email'].map((item) => <MenuItem key={item} value={item}>{item === 'All' ? 'All types' : item}</MenuItem>)}</Select></FormControl>
            <FormControl size="small"><Select value={priority} onChange={(event) => setPriority(event.target.value)} sx={selectSx}>{['All', 'High', 'Medium', 'Low'].map((item) => <MenuItem key={item} value={item}>{item === 'All' ? 'All priorities' : item}</MenuItem>)}</Select></FormControl>
            {(search || status !== 'All' || type !== 'All' || priority !== 'All') && <Button onClick={clearFilters} color="inherit">Clear</Button>}
          </Stack>
        </Stack>
      </Box>

      {selectedCount > 0 && <Stack direction="row" alignItems="center" spacing={1} sx={{ minHeight: 52, px: 2, bgcolor: 'rgba(37, 99, 235, .06)', borderBottom: '1px solid', borderColor: 'rgba(37, 99, 235, .14)', overflowX: 'auto' }}><Typography variant="body2" fontWeight={700} color="primary.main" sx={{ mr: 1, whiteSpace: 'nowrap' }}>{selectedCount} selected</Typography><Button size="small" color="inherit" startIcon={<TaskAltOutlined />} onClick={() => runBulkAction('Complete')}>Complete</Button><Button size="small" color="inherit" startIcon={<ArchiveOutlined />} onClick={() => runBulkAction('Archive')}>Archive</Button><Button size="small" color="error" startIcon={<DeleteOutlineOutlined />} onClick={() => runBulkAction('Delete')}>Delete</Button></Stack>}

      <Box sx={{ height: 668, width: '100%' }}>
        <DataGrid
          rows={rows}
          columns={columns}
          checkboxSelection
          disableRowSelectionOnClick
          rowSelectionModel={selection}
          onRowSelectionModelChange={setSelection}
          paginationModel={paginationModel}
          onPaginationModelChange={setPaginationModel}
          pageSizeOptions={[10, 20, 50]}
          columnVisibilityModel={{ type: !mobile, priority: !tablet, owner: !mobile, dueDate: !tablet }}
          rowHeight={58}
          columnHeaderHeight={48}
          localeText={{ noRowsLabel: 'No activities match your filters' }}
          sx={{ border: 0, borderRadius: 0, '& .MuiDataGrid-columnHeaders': { bgcolor: '#F9FAFB', borderColor: 'divider' }, '& .MuiDataGrid-columnHeaderTitle': { fontWeight: 700, fontSize: 12, color: 'text.secondary' }, '& .MuiDataGrid-cell': { borderColor: 'divider' }, '& .MuiDataGrid-row:hover': { bgcolor: 'rgba(37, 99, 235, .035)' }, '& .MuiDataGrid-footerContainer': { borderColor: 'divider' }, '& .MuiDataGrid-cell:focus, & .MuiDataGrid-columnHeader:focus': { outline: 'none' } }}
        />
      </Box>
    </Paper>
    <Snackbar open={Boolean(notice)} autoHideDuration={2800} onClose={() => setNotice('')} anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}><Alert severity="success" variant="filled" onClose={() => setNotice('')}>{notice}</Alert></Snackbar>
  </Box>
}


