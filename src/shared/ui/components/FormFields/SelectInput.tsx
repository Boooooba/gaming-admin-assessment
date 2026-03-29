import {
  FormControl,
  FormHelperText,
  InputLabel,
  MenuItem,
  Select,
} from '@mui/material';
import { useController, type Control, type FieldValues, type Path } from 'react-hook-form';

export interface SelectOption {
  value: string;
  label: string;
}

interface SelectInputProps<T extends FieldValues> {
  name: Path<T>;
  control: Control<T>;
  label: string;
  options: SelectOption[];
  disabled?: boolean;
  required?: boolean;
}

export function SelectInput<T extends FieldValues>({
  name,
  control,
  label,
  options,
  disabled,
  required,
}: SelectInputProps<T>) {
  const {
    field,
    fieldState: { error },
  } = useController({ name, control });

  const labelId = `${name}-label`;

  return (
    <FormControl fullWidth size="small" error={!!error} disabled={disabled} required={required}>
      <InputLabel id={labelId}>{label}</InputLabel>
      <Select {...field} labelId={labelId} label={label}>
        {options.map((opt) => (
          <MenuItem key={opt.value} value={opt.value}>
            {opt.label}
          </MenuItem>
        ))}
      </Select>
      {error && <FormHelperText>{error.message}</FormHelperText>}
    </FormControl>
  );
}
