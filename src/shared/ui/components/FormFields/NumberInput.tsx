import { TextField } from '@mui/material';
import type { TextFieldProps } from '@mui/material';
import { useController, type Control, type FieldValues, type Path } from 'react-hook-form';

interface NumberInputProps<T extends FieldValues> extends Omit<TextFieldProps, 'name' | 'type'> {
  name: Path<T>;
  control: Control<T>;
}

export function NumberInput<T extends FieldValues>({
  name,
  control,
  ...rest
}: NumberInputProps<T>) {
  const {
    field,
    fieldState: { error },
  } = useController({ name, control });

  return (
    <TextField
      {...field}
      {...rest}
      onChange={(e) => {
        const v = e.target.value;
        field.onChange(v === '' ? '' : Number(v));
      }}
      value={field.value ?? ''}
      type="number"
      error={!!error}
      helperText={error?.message ?? rest.helperText}
      fullWidth
      size="small"
    />
  );
}
