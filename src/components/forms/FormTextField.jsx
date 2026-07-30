import { Controller } from 'react-hook-form'
import { MenuItem, TextField } from '@mui/material'

export function FormTextField({ name, control, rules, options, helperText, ...props }) {
  return (
    <Controller
      name={name}
      control={control}
      rules={rules}
      render={({ field, fieldState }) => (
        <TextField
          {...field}
          {...props}
          select={Boolean(options)}
          fullWidth
          error={Boolean(fieldState.error)}
          helperText={fieldState.error?.message || helperText || ' '}
          slotProps={{ formHelperText: { sx: { mx: .25 } } }}
        >
          {options?.map((option) => {
            const item = typeof option === 'string' ? { label: option, value: option } : option
            return <MenuItem key={item.value} value={item.value}>{item.label}</MenuItem>
          })}
        </TextField>
      )}
    />
  )
}
