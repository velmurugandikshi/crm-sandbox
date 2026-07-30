import { Search } from '@mui/icons-material'
import { Box, Button, InputAdornment, MenuItem, Stack, TextField } from '@mui/material'

export function FilterBar({ search, onSearch, status, onStatus, owner, onOwner, priority, onPriority, onClear }) {
  return <Box sx={{ p: 1.25, bgcolor: 'background.paper', border: '1px solid', borderColor: 'divider', borderRadius: '10px', mb: 1.5 }}><Stack direction={{ xs: 'column', md: 'row' }} spacing={1}>
    <TextField value={search} onChange={(event) => onSearch(event.target.value)} placeholder="Search records..." sx={{ flex: 1, minWidth: { md: 240 } }} slotProps={{ input: { startAdornment: <InputAdornment position="start"><Search sx={{ fontSize: 16 }} /></InputAdornment> } }} />
    <Stack direction="row" spacing={1} sx={{ overflowX: 'auto' }}><TextField select label="Status" value={status} onChange={(event) => onStatus(event.target.value)} sx={{ minWidth: 120 }}>{['All','Draft','Pending','In Progress','Approved','Completed','Overdue','Active','Cancelled'].map((item) => <MenuItem value={item} key={item}>{item}</MenuItem>)}</TextField><TextField select label="Owner" value={owner} onChange={(event) => onOwner(event.target.value)} sx={{ minWidth: 135 }}>{['All','Jane Doe','Marcus Thorne','Sarah Chen','Arun Kumar','Priya Sharma','David Wilson'].map((item) => <MenuItem value={item} key={item}>{item}</MenuItem>)}</TextField><TextField select label="Priority" value={priority} onChange={(event) => onPriority(event.target.value)} sx={{ minWidth: 110 }}>{['All','High','Medium','Low'].map((item) => <MenuItem value={item} key={item}>{item}</MenuItem>)}</TextField><Button color="inherit" onClick={onClear}>Clear</Button></Stack>
  </Stack></Box>
}
