import { FormHelperText, FormControl } from '@mui/material';
import { DateTimePicker } from '@mui/x-date-pickers/DateTimePicker';
import dayjs from 'dayjs';
import { useController, type Control, type FieldValues, type Path } from 'react-hook-form';

interface DatePickerInputProps<T extends FieldValues> {
  name: Path<T>;
  control: Control<T>;
  label: string;
  disabled?: boolean;
  required?: boolean;
  minDateTime?: string;
}

export function DatePickerInput<T extends FieldValues>({
  name,
  control,
  label,
  disabled,
  minDateTime,
}: DatePickerInputProps<T>) {
  const {
    field,
    fieldState: { error },
  } = useController({ name, control });

  return (
    <FormControl fullWidth size="small" error={!!error}>
      <DateTimePicker
        label={label}
        value={field.value ? dayjs(field.value as string) : null}
        onChange={(val) => field.onChange(val ? val.toISOString() : '')}
        disabled={disabled}
        minDateTime={minDateTime ? dayjs(minDateTime) : undefined}
        slotProps={{
          textField: {
            size: 'small',
            fullWidth: true,
            error: !!error,
          },
        }}
      />
      {error && <FormHelperText>{error.message}</FormHelperText>}
    </FormControl>
  );
}
