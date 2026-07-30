import { ArrowBack, SaveOutlined } from '@mui/icons-material'
import { Alert, Box, Button, Paper, Snackbar, Stack, Typography } from '@mui/material'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { useNavigate, useParams } from 'react-router-dom'
import { FormSection, FormTextField } from '../../components/forms'

export function ModuleFormPage({ config, moduleKey }) {
  const navigate = useNavigate()
  const { id } = useParams()
  const editing = Boolean(id)
  const [saved, setSaved] = useState(false)
  const { control, handleSubmit, formState: { isSubmitting } } = useForm({
    defaultValues: { subject: editing ? config.records[0].subject : '', customer: editing ? config.records[0].customer : '', owner: 'Jane Doe', priority: 'Medium', status: 'Draft', description: '', related: '', value: '', terms: 'Standard commercial terms apply.' },
    mode: 'onBlur',
  })
  const submit = async () => { await new Promise((resolve) => setTimeout(resolve, 400)); setSaved(true) }

  return (
    <Box component="form" onSubmit={handleSubmit(submit)}>
      <Button startIcon={<ArrowBack />} color="inherit" onClick={() => navigate(`/${moduleKey}/all`)} sx={{ mb: .75 }}>Back to {config.title}</Button>
      <Stack direction={{ xs: 'column', sm: 'row' }} justifyContent="space-between" spacing={1} sx={{ mb: 1.5 }}>
        <Box><Typography variant="h1">{editing ? 'Edit' : 'Create'} {config.singular}</Typography><Typography variant="body2" color="text.secondary">Enter the required information and ownership details.</Typography></Box>
        <Stack direction="row" spacing={.75}><Button variant="outlined">Save Draft</Button><Button type="submit" variant="contained" startIcon={<SaveOutlined />} loading={isSubmitting}>Save {config.singular}</Button></Stack>
      </Stack>
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', lg: '1.4fr .8fr' }, gap: 1.25, alignItems: 'start' }}>
        <Paper sx={{ p: 2 }}><FormSection title="Basic Information"><Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: '0 1.25rem' }}>
          <Box sx={{ gridColumn: { sm: '1/-1' } }}><FormTextField name="subject" control={control} label={`${config.singular} title`} rules={{ required: 'Title is required', minLength: { value: 3, message: 'Enter at least 3 characters' } }} /></Box>
          <FormTextField name="customer" control={control} label="Customer" options={['Global Dynamics Inc.','Stark Industries','Wayne Enterprises','Acme Solutions','Kumar Jewellery']} rules={{ required: 'Customer is required' }} />
          <FormTextField name="related" control={control} label="Related record" /><FormTextField name="owner" control={control} label="Assigned employee" options={['Jane Doe','Marcus Thorne','Sarah Chen','Arun Kumar','Priya Sharma']} /><FormTextField name="value" control={control} label="Value" type="number" />
          <Box sx={{ gridColumn: { sm: '1/-1' } }}><FormTextField name="description" control={control} label="Description" multiline minRows={5} /></Box>
        </Box></FormSection></Paper>
        <Stack spacing={1.25}><Paper sx={{ p: 2 }}><FormSection title="Workflow"><FormTextField name="priority" control={control} label="Priority" options={['High','Medium','Low']} /><FormTextField name="status" control={control} label="Status" options={['Draft','Pending','In Progress','Approved','Completed']} /></FormSection></Paper><Paper sx={{ p: 2 }}><FormSection title="Terms and Notes"><FormTextField name="terms" control={control} label="Terms" multiline minRows={5} /></FormSection></Paper></Stack>
      </Box>
      <Snackbar open={saved} autoHideDuration={2000} onClose={() => setSaved(false)}><Alert variant="filled" severity="success">{config.singular} saved successfully</Alert></Snackbar>
    </Box>
  )
}
