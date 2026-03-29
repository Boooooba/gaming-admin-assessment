import {
  Box,
  Button,
  Divider,
  Grid,
  IconButton,
  Paper,
  Typography,
} from '@mui/material';
import { Add as AddIcon, Delete as DeleteIcon } from '@mui/icons-material';
import { useFieldArray, type Control, type FieldErrors } from 'react-hook-form';
import type { LeaderboardFormValues } from '../../model/schemas';
import { TextInput } from '@/shared/ui/components/FormFields/TextInput';
import { NumberInput } from '@/shared/ui/components/FormFields/NumberInput';
import { SelectInput } from '@/shared/ui/components/FormFields/SelectInput';
import { PRIZE_TYPE_OPTIONS } from '../../model/constants';

interface Props {
  control: Control<LeaderboardFormValues>;
  errors: FieldErrors<LeaderboardFormValues>;
  disabled?: boolean;
}

export function PrizeFieldArray({ control, errors, disabled }: Props) {
  const { fields, append, remove } = useFieldArray({
    control,
    name: 'prizes',
  });

  return (
    <Box>
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1 }}>
        <Typography variant="subtitle1" fontWeight={600}>
          Prizes
        </Typography>
        {!disabled && (
          <Button
            startIcon={<AddIcon />}
            size="small"
            onClick={() =>
              append({
                id: '',
                rank: fields.length + 1,
                name: '',
                type: 'coins',
                amount: 0,
                imageUrl: '',
              })
            }
          >
            Add Prize
          </Button>
        )}
      </Box>

      {typeof errors.prizes?.root?.message === 'string' && (
        <Typography color="error" variant="caption">
          {errors.prizes.root.message}
        </Typography>
      )}
      {typeof errors.prizes?.message === 'string' && (
        <Typography color="error" variant="caption">
          {errors.prizes.message}
        </Typography>
      )}

      {fields.length === 0 && (
        <Typography variant="body2" color="text.secondary" sx={{ py: 2 }}>
          No prizes added yet. Add at least one prize.
        </Typography>
      )}

      {fields.map((field, index) => (
        <Paper key={field.id} variant="outlined" sx={{ p: 2, mb: 1 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1 }}>
            <Typography variant="caption" fontWeight={600}>
              Prize #{index + 1}
            </Typography>
            {!disabled && (
              <IconButton size="small" color="error" onClick={() => remove(index)}>
                <DeleteIcon fontSize="small" />
              </IconButton>
            )}
          </Box>
          <Divider sx={{ mb: 2 }} />
          <Grid container spacing={2}>
            <Grid item xs={6} sm={3}>
              <NumberInput
                name={`prizes.${index}.rank`}
                control={control}
                label="Rank"
                disabled={disabled}
              />
            </Grid>
            <Grid item xs={6} sm={3}>
              <SelectInput
                name={`prizes.${index}.type`}
                control={control}
                label="Type"
                options={PRIZE_TYPE_OPTIONS}
                disabled={disabled}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextInput
                name={`prizes.${index}.name`}
                control={control}
                label="Prize Name"
                disabled={disabled}
              />
            </Grid>
            <Grid item xs={6} sm={3}>
              <NumberInput
                name={`prizes.${index}.amount`}
                control={control}
                label="Amount"
                disabled={disabled}
              />
            </Grid>
            <Grid item xs={12} sm={9}>
              <TextInput
                name={`prizes.${index}.imageUrl`}
                control={control}
                label="Image URL (optional)"
                disabled={disabled}
              />
            </Grid>
          </Grid>
        </Paper>
      ))}
    </Box>
  );
}
