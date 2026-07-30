import { Add, DownloadOutlined, UploadOutlined } from '@mui/icons-material'
import { Alert, Box, Button, Paper, Snackbar, Tab, Tabs } from '@mui/material'
import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { FilterBar } from '../../components/common/FilterBar'
import { PageHeader } from '../../components/common/PageHeader'
import { ConfirmDialog } from '../../components/dialogs/ConfirmDialog'
import { DetailsDrawer } from '../../components/drawers/DetailsDrawer'
import { CompactDataTable } from '../../components/tables/CompactDataTable'

const tabs = ['All','Today','Upcoming','Pending','In Progress','Completed','Overdue','Cancelled']
export function ModuleListPage({ config, view = 'all' }) {
  const navigate = useNavigate()
  const [search,setSearch] = useState(''); const [status,setStatus] = useState(view === 'all' ? 'All' : view.replaceAll('-', ' ').replace(/\b\w/g, (c) => c.toUpperCase())); const [owner,setOwner] = useState('All'); const [priority,setPriority] = useState('All')
  const [records,setRecords] = useState(config.records); const [selected,setSelected] = useState(null); const [deleteRecord,setDeleteRecord] = useState(null); const [notice,setNotice] = useState('')
  const rows = useMemo(() => records.filter((row) => (!search || [row.id,row.subject,row.customer,row.owner].some((value) => value.toLowerCase().includes(search.toLowerCase()))) && (status === 'All' || row.status === status) && (owner === 'All' || row.owner === owner) && (priority === 'All' || row.priority === priority)), [owner,priority,records,search,status])
  const complete = (record) => { if (record) setRecords((items) => items.map((item) => item.id === record.id ? { ...item, status: 'Completed' } : item)); setNotice(record ? `${record.id} marked complete` : 'Selected records updated') }
  const remove = () => { if (deleteRecord) setRecords((items) => items.filter((item) => item.id !== deleteRecord.id)); setNotice('Record deleted'); setDeleteRecord(null) }
  return <Box><PageHeader eyebrow="Operational Oversight" title={view === 'all' ? config.title : `${view.replaceAll('-', ' ')} ${config.title}`} subtitle={`Manage and track ${config.title.toLowerCase()} across your customer operations.`} actions={<><Button variant="outlined" startIcon={<UploadOutlined />}>Import</Button><Button variant="outlined" startIcon={<DownloadOutlined />}>Export</Button><Button variant="contained" startIcon={<Add />} onClick={() => navigate(`/${config.title.toLowerCase().replaceAll(' ','-')}/create`)}>Create {config.singular}</Button></>} />
    <Paper sx={{ mb: 1.25, overflow: 'hidden' }}><Tabs value={tabs.includes(status) ? status : 'All'} onChange={(_,value) => setStatus(value)} variant="scrollable" scrollButtons={false} sx={{ minHeight: 38, '& .MuiTab-root': { minHeight: 38, py: 0, fontSize: 10.5 } }}>{tabs.map((tab) => <Tab key={tab} value={tab} label={tab} />)}</Tabs></Paper>
    <FilterBar search={search} onSearch={setSearch} status={status} onStatus={setStatus} owner={owner} onOwner={setOwner} priority={priority} onPriority={setPriority} onClear={() => { setSearch(''); setStatus('All'); setOwner('All'); setPriority('All') }} />
    <Paper sx={{ overflow: 'hidden' }}><CompactDataTable rows={rows} onView={setSelected} onEdit={(record) => navigate(`/${config.title.toLowerCase().replaceAll(' ','-')}/${record.id}/edit`)} onDelete={setDeleteRecord} onComplete={complete} /></Paper>
    <DetailsDrawer open={Boolean(selected)} record={selected} module={config.singular} onClose={() => setSelected(null)} onEdit={() => navigate(`/${config.title.toLowerCase().replaceAll(' ','-')}/${selected.id}/edit`)} /><ConfirmDialog open={Boolean(deleteRecord)} title={`Delete ${config.singular.toLowerCase()}?`} description={deleteRecord && `${deleteRecord.id} — ${deleteRecord.subject} will be permanently removed.`} onClose={() => setDeleteRecord(null)} onConfirm={remove} /><Snackbar open={Boolean(notice)} autoHideDuration={2400} onClose={() => setNotice('')}><Alert severity="success" variant="filled">{notice}</Alert></Snackbar>
  </Box>
}

