import { useState } from 'react'
import { ArrowBack, AutoAwesomeOutlined, SaveOutlined } from '@mui/icons-material'
import { Alert, Box, Button, Chip, Paper, Snackbar, Stack, Typography } from '@mui/material'
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider'
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs'
import dayjs from 'dayjs'
import { useForm, useWatch } from 'react-hook-form'
import { Link as RouterLink, useNavigate } from 'react-router-dom'
import { FormDateTimePicker, FormSection, FormTextField } from '../../components/forms'

const typeOptions = ['Call', 'Meeting', 'Task', 'Email', 'Visit']
const accountOptions = ['Global Logistics Corp.', 'Nebula Systems', 'Innovate Hub', 'Vertex Labs', 'Northstar Finance', 'Acme Industries']
const ownerOptions = ['Aisha Khan', 'Marcus Lee', 'Priya Shah', 'Daniel Kim', 'Sofia Reyes']
const priorityOptions = ['High', 'Medium', 'Low']
const reminderOptions = [
  { label: 'No reminder', value: 'none' }, { label: '10 minutes before', value: '10m' },
  { label: '30 minutes before', value: '30m' }, { label: '1 hour before', value: '1h' },
  { label: '1 day before', value: '1d' },
]
const defaultValues = {
  title: '', type: 'Call', account: '', contact: '', description: '',
  startAt: dayjs().add(1, 'hour').startOf('hour'), endAt: dayjs().add(2, 'hour').startOf('hour'),
  owner: 'Aisha Khan', priority: 'Medium', status: 'Scheduled', reminder: '30m', location: '', tags: '',
}

export default function CreateActivity() {
  const navigate = useNavigate()
  const [saved, setSaved] = useState(false)
  const { control, handleSubmit, formState: { isSubmitting, isDirty } } = useForm({ defaultValues, mode: 'onBlur' })
  const startAt = useWatch({ control, name: 'startAt' })

  const onSubmit = async () => {
    await new Promise((resolve) => setTimeout(resolve, 500))
    setSaved(true)
  }

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <Box component="form" noValidate onSubmit={handleSubmit(onSubmit)}>
        <Stack direction={{ xs: 'column', sm: 'row' }} justifyContent="space-between" alignItems={{ xs: 'flex-start', sm: 'center' }} spacing={2} sx={{ mb: 3 }}>
          <Box>
            <Button component={RouterLink} to="/activities/all" color="inherit" size="small" startIcon={<ArrowBack />} sx={{ mb: 1, ml: -.75 }}>All activities</Button>
            <Typography component="h1" variant="h2">Create Activity</Typography>
            <Typography color="text.secondary" sx={{ mt: .5 }}>Plan a customer touchpoint and assign clear ownership.</Typography>
          </Box>
          <Chip icon={<AutoAwesomeOutlined />} label="Smart scheduling enabled" variant="outlined" color="primary" />
        </Stack>

        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', lg: 'minmax(0, 1.45fr) minmax(320px, .8fr)' }, gap: 2.5, alignItems: 'start' }}>
          <Paper sx={{ p: { xs: 2, sm: 3 }, boxShadow: '0 6px 24px rgba(15, 23, 42, .06)' }}>
            <FormSection title="Activity details" description="Add the core context your team needs to prepare.">
              <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, minmax(0, 1fr))' }, columnGap: 2, rowGap: .25 }}>
                <Box sx={{ gridColumn: { sm: '1 / -1' } }}><FormTextField name="title" control={control} label="Activity title" placeholder="e.g. Quarterly review call" rules={{ required: 'Activity title is required', minLength: { value: 3, message: 'Use at least 3 characters' }, maxLength: { value: 100, message: 'Keep the title under 100 characters' } }} /></Box>
                <FormTextField name="type" control={control} label="Activity type" options={typeOptions} rules={{ required: 'Select an activity type' }} />
                <FormTextField name="account" control={control} label="Related account" options={accountOptions} rules={{ required: 'Select a related account' }} />
                <FormTextField name="contact" control={control} label="Primary contact" placeholder="Contact name" rules={{ required: 'Primary contact is required' }} />
                <FormTextField name="location" control={control} label="Location or meeting link" placeholder="Office, Zoom, or phone" />
                <Box sx={{ gridColumn: { sm: '1 / -1' } }}><FormTextField name="description" control={control} label="Description" placeholder="Add an agenda, objectives, or useful preparation notes..." multiline minRows={5} rules={{ maxLength: { value: 1000, message: 'Keep notes under 1,000 characters' } }} helperText="Optional · up to 1,000 characters" /></Box>
              </Box>
            </FormSection>
          </Paper>

          <Stack spacing={2.5}>
            <Paper sx={{ p: { xs: 2, sm: 3 }, boxShadow: '0 6px 24px rgba(15, 23, 42, .06)' }}>
              <FormSection title="Schedule" description="Set timing and notification preferences.">
                <Stack spacing={.25}>
                  <FormDateTimePicker name="startAt" control={control} label="Starts" disablePast rules={{ required: 'Start date and time are required' }} />
                  <FormDateTimePicker name="endAt" control={control} label="Ends" minDateTime={startAt} rules={{ required: 'End date and time are required', validate: (value) => value?.isAfter(startAt) || 'End time must be after the start time' }} />
                  <FormTextField name="reminder" control={control} label="Reminder" options={reminderOptions} />
                </Stack>
              </FormSection>
            </Paper>

            <Paper sx={{ p: { xs: 2, sm: 3 }, boxShadow: '0 6px 24px rgba(15, 23, 42, .06)' }}>
              <FormSection title="Ownership" description="Assign responsibility and urgency.">
                <Stack spacing={.25}>
                  <FormTextField name="owner" control={control} label="Activity owner" options={ownerOptions} rules={{ required: 'Select an owner' }} />
                  <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 1.5 }}><FormTextField name="priority" control={control} label="Priority" options={priorityOptions} /><FormTextField name="status" control={control} label="Status" options={['Scheduled', 'In Progress', 'Completed']} /></Box>
                  <FormTextField name="tags" control={control} label="Tags" placeholder="renewal, enterprise" helperText="Separate tags with commas" />
                </Stack>
              </FormSection>
            </Paper>
          </Stack>
        </Box>

        <Paper sx={{ position: 'sticky', bottom: 12, zIndex: 5, mt: 2.5, p: 1.5, px: { sm: 2 }, boxShadow: '0 12px 40px rgba(15, 23, 42, .14)', bgcolor: 'rgba(255,255,255,.96)', backdropFilter: 'blur(12px)' }}>
          <Stack direction="row" alignItems="center" justifyContent="space-between" spacing={2}>
            <Typography variant="body2" color="text.secondary" sx={{ display: { xs: 'none', sm: 'block' } }}>{isDirty ? 'You have unsaved changes' : 'Complete the required fields to continue'}</Typography>
            <Stack direction="row" spacing={1} sx={{ ml: 'auto' }}><Button color="inherit" onClick={() => navigate('/activities/all')}>Cancel</Button><Button type="submit" variant="contained" startIcon={<SaveOutlined />} loading={isSubmitting}>Create activity</Button></Stack>
          </Stack>
        </Paper>
      </Box>
      <Snackbar open={saved} autoHideDuration={1800} onClose={() => setSaved(false)} anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}><Alert severity="success" variant="filled" onClose={() => setSaved(false)}>Activity created successfully</Alert></Snackbar>
    </LocalizationProvider>
  )
}


