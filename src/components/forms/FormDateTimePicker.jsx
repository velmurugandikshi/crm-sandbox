import { Controller } from 'react-hook-form'
import { DateTimePicker } from '@mui/x-date-pickers/DateTimePicker'

export function FormDateTimePicker({ name, control, rules, helperText, ...props }) {
  return (
    <Controller
      name={name}
      control={control}
      rules={rules}
      render={({ field, fieldState }) => (
        <DateTimePicker
          {...field}
          {...props}
          slotProps={{
            textField: {
              fullWidth: true,
              error: Boolean(fieldState.error),
              helperText: fieldState.error?.message || helperText || ' ',
              slotProps: { formHelperText: { sx: { mx: .25 } } },
            },
          }}
        />
      )}
    />
  )
}
