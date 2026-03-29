import { TextField } from '@mui/material';
import type { TextFieldProps } from '@mui/material';
import { useController, type Control, type FieldValues, type Path } from 'react-hook-form';

interface TextInputProps<T extends FieldValues> extends Omit<TextFieldProps, 'name'> {
  name: Path<T>;
  control: Control<T>;
}

export function TextInput<T extends FieldValues>({
  name,
  control,
  ...rest
}: TextInputProps<T>) {
  const {
    field,
    fieldState: { error },
  } = useController({ name, control });

  return (
    <TextField
      {...field}
      {...rest}
      error={!!error}
      helperText={error?.message ?? rest.helperText}
      fullWidth
      size="small"
    />
  );
}
