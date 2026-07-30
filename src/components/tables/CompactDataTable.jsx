import { DeleteOutlineOutlined, EditOutlined, MoreHoriz, VisibilityOutlined } from '@mui/icons-material'
import { Avatar, Box, Button, Card, IconButton, Menu, MenuItem, Stack, Typography, useMediaQuery, useTheme } from '@mui/material'
import { DataGrid } from '@mui/x-data-grid'
import dayjs from 'dayjs'
import { useMemo, useState } from 'react'
import { PriorityBadge, StatusChip } from '../common/Badges'

function RowMenu({ row, onView, onEdit, onDelete, onComplete }) {
  const [anchor, setAnchor] = useState(null)
  const act = (callback) => { setAnchor(null); callback(row) }
  return <><IconButton aria-label="Row actions" onClick={(event) => setAnchor(event.currentTarget)}><MoreHoriz /></IconButton><Menu anchorEl={anchor} open={Boolean(anchor)} onClose={() => setAnchor(null)}><MenuItem onClick={() => act(onView)}><VisibilityOutlined sx={{ mr: 1, fontSize: 17 }} />View</MenuItem><MenuItem onClick={() => act(onEdit)}><EditOutlined sx={{ mr: 1, fontSize: 17 }} />Edit</MenuItem><MenuItem onClick={() => act(onComplete)}>Mark complete</MenuItem><MenuItem onClick={() => act(onDelete)} sx={{ color: 'error.main' }}><DeleteOutlineOutlined sx={{ mr: 1, fontSize: 17 }} />Delete</MenuItem></Menu></>
}

export function CompactDataTable({ rows, onView, onEdit, onDelete, onComplete }) {
  const theme = useTheme()
  const mobile = useMediaQuery(theme.breakpoints.down('sm'))
  const [selection, setSelection] = useState({ type: 'include', ids: new Set() })
  const [pagination, setPagination] = useState({ page: 0, pageSize: 10 })
  const count = selection.type === 'exclude' ? rows.length - selection.ids.size : selection.ids.size
  const columns = useMemo(() => [
    { field: 'id', headerName: 'ID', width: 102 },
    { field: 'type', headerName: 'TYPE', width: 82 },
    { field: 'subject', headerName: 'SUBJECT', minWidth: 175, flex: 1, renderCell: ({ row }) => <Box sx={{ overflow: 'hidden' }}><Typography variant="body2" fontWeight={700} noWrap>{row.subject}</Typography><Typography variant="caption" color="text.secondary" noWrap>{row.related}</Typography></Box> },
    { field: 'customer', headerName: 'CUSTOMER', minWidth: 145, flex: .8 },
    { field: 'owner', headerName: 'ASSIGNED TO', width: 145, renderCell: ({ value }) => <Stack direction="row" spacing={.75} alignItems="center"><Avatar sx={{ width: 23, height: 23, fontSize: 8, bgcolor: 'secondary.main' }}>{value.split(' ').map((word) => word[0]).join('')}</Avatar><Typography variant="body2" noWrap>{value}</Typography></Stack> },
    { field: 'dueDate', headerName: 'DUE DATE', width: 112, renderCell: ({ value }) => dayjs(value).format('MMM D, YYYY') },
    { field: 'priority', headerName: 'PRIORITY', width: 92, renderCell: ({ value }) => <PriorityBadge value={value} /> },
    { field: 'status', headerName: 'STATUS', width: 105, renderCell: ({ value }) => <StatusChip value={value} /> },
    { field: 'actions', headerName: '', width: 48, sortable: false, filterable: false, renderCell: ({ row }) => <RowMenu row={row} onView={onView} onEdit={onEdit} onDelete={onDelete} onComplete={onComplete} /> },
  ], [onComplete, onDelete, onEdit, onView])

  if (mobile) return <Stack spacing={1}>{rows.length ? rows.slice(pagination.page * 10, pagination.page * 10 + 10).map((row) => <Card key={row.id} onClick={() => onView(row)} sx={{ p: 1.25 }}><Stack direction="row" justifyContent="space-between" spacing={1}><Box sx={{ minWidth: 0 }}><Typography variant="caption" color="primary.main" fontWeight={700}>{row.id} · {row.type}</Typography><Typography variant="body2" fontWeight={700} noWrap>{row.subject}</Typography><Typography variant="caption" color="text.secondary">{row.customer}</Typography></Box><RowMenu row={row} onView={onView} onEdit={onEdit} onDelete={onDelete} onComplete={onComplete} /></Stack><Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mt: 1 }}><Stack direction="row" spacing={.5}><PriorityBadge value={row.priority} /><StatusChip value={row.status} /></Stack><Typography variant="caption" color="text.secondary">{dayjs(row.dueDate).format('MMM D')}</Typography></Stack></Card>) : <Card sx={{ p: 4, textAlign: 'center' }}><Typography variant="body2" color="text.secondary">No records found</Typography></Card>}</Stack>

  return <Box>{count > 0 && <Stack direction="row" alignItems="center" spacing={1} sx={{ px: 1.5, height: 42, bgcolor: '#EFF6FF', borderBottom: '1px solid', borderColor: '#BFDBFE' }}><Typography variant="body2" color="primary.main" fontWeight={700}>{count} selected</Typography><Button onClick={() => onComplete()}>Mark complete</Button><Button>Assign</Button><Button color="error" onClick={() => onDelete()}>Delete</Button></Stack>}<Box sx={{ height: 548 }}><DataGrid rows={rows} columns={columns} checkboxSelection disableRowSelectionOnClick rowSelectionModel={selection} onRowSelectionModelChange={setSelection} paginationModel={pagination} onPaginationModelChange={setPagination} pageSizeOptions={[10,20,50]} rowHeight={48} columnHeaderHeight={40} sx={{ border: 0, '& .MuiDataGrid-columnHeaders': { bgcolor: '#F8FAFC' }, '& .MuiDataGrid-columnHeaderTitle': { fontSize: 10, fontWeight: 800, color: 'text.secondary', letterSpacing: '.04em' }, '& .MuiDataGrid-cell': { fontSize: 11.5, borderColor: '#EEF2F7' }, '& .MuiDataGrid-row:hover': { bgcolor: '#F8FAFC' }, '& .MuiDataGrid-cell:focus, & .MuiDataGrid-columnHeader:focus': { outline: 'none' } }} /></Box></Box>
}
