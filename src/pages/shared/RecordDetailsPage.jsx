import { Add, DeleteOutlineOutlined, EditOutlined } from '@mui/icons-material'
import { Box, Button, Paper, Stack, Tab, Tabs, Typography } from '@mui/material'
import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { PageHeader } from '../../components/common/PageHeader'
import { PriorityBadge, StatusChip } from '../../components/common/Badges'

const tabLabels = ['Overview', 'Notes', 'Attachments', 'Comments', 'History', 'Related Records']
export function RecordDetailsPage({ config, moduleKey }) {
  const navigate = useNavigate(); const { id, view } = useParams(); const [tab, setTab] = useState(0)
  const record = config.records.find((row) => row.id === (id || view)) || config.records[0]
  const details = [['Owner', record.owner], ['Customer', record.customer], ['Related', record.related], ['Due date', record.dueDate], ['Value', `$${record.value.toLocaleString()}`]]
  return <Box>
    <PageHeader eyebrow={`${config.singular} Details`} title={record.subject} subtitle={`${record.id} · ${record.customer}`} actions={<><Button variant="outlined" startIcon={<EditOutlined />} onClick={() => navigate(`/${moduleKey}/${record.id}/edit`)}>Edit</Button><Button variant="contained">Mark Complete</Button><Button color="error" startIcon={<DeleteOutlineOutlined />}>Delete</Button></>} />
    <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', lg: '1fr 280px' }, gap: 1 }}>
      <Paper sx={{ overflow: 'hidden' }}><Tabs value={tab} onChange={(_, value) => setTab(value)} variant="scrollable" sx={{ borderBottom: '1px solid', borderColor: 'divider', minHeight: 40, '& .MuiTab-root': { minHeight: 40, fontSize: 10.5 } }}>{tabLabels.map((label) => <Tab key={label} label={label} />)}</Tabs><Box sx={{ p: 2 }}>{tab === 4 ? <Stack>{['Record created', `Assigned to ${record.owner}`, `Status changed to ${record.status}`, 'Customer notified'].map((event, index) => <Box key={event} sx={{ display: 'grid', gridTemplateColumns: '16px 1fr', gap: 1, pb: 2 }}><Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: index ? '#CBD5E1' : 'primary.main', mt: .5 }} /><Box><Typography variant="body2" fontWeight={700}>{event}</Typography><Typography variant="caption" color="text.secondary">{index + 1} day ago</Typography></Box></Box>)}</Stack> : <Box><Typography variant="h4">{tabLabels[tab]}</Typography><Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>All {config.singular.toLowerCase()} information and customer context is available here. Use the actions above to update this record.</Typography></Box>}</Box></Paper>
      <Paper sx={{ p: 1.5 }}><Stack direction="row" spacing={.5} sx={{ mb: 1.5 }}><StatusChip value={record.status} /><PriorityBadge value={record.priority} /></Stack>{details.map(([label, value]) => <Box key={label} sx={{ py: .8, borderBottom: '1px solid', borderColor: 'divider' }}><Typography variant="caption" color="text.secondary">{label}</Typography><Typography variant="body2" fontWeight={600}>{value}</Typography></Box>)}<Button fullWidth variant="outlined" startIcon={<Add />} sx={{ mt: 1.5 }}>Add Note</Button></Paper>
    </Box>
  </Box>
}

