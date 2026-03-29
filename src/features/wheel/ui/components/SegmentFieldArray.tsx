import {
  Alert,
  Box,
  Button,
  Divider,
  Grid,
  IconButton,
  Paper,
  Typography,
} from '@mui/material';
import { Add as AddIcon, Delete as DeleteIcon } from '@mui/icons-material';
import { useFieldArray, useWatch, type Control, type FieldErrors } from 'react-hook-form';
import type { WheelFormValues } from '../../model/schemas';
import { TextInput } from '@/shared/ui/components/FormFields/TextInput';
import { NumberInput } from '@/shared/ui/components/FormFields/NumberInput';
import { SelectInput } from '@/shared/ui/components/FormFields/SelectInput';
import { PRIZE_TYPE_OPTIONS } from '../../model/constants';

interface Props {
  control: Control<WheelFormValues>;
  errors: FieldErrors<WheelFormValues>;
  disabled?: boolean;
}

export function SegmentFieldArray({ control, errors, disabled }: Props) {
  const { fields, append, remove } = useFieldArray({ control, name: 'segments' });
  const segments = useWatch({ control, name: 'segments' }) ?? [];

  const totalWeight = segments.reduce((sum, s) => sum + (Number(s?.weight) || 0), 0);
  const weightOk = totalWeight === 100;

  return (
    <Box>
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1 }}>
        <Typography variant="subtitle1" fontWeight={600}>
          Segments ({fields.length}/12)
        </Typography>
        {!disabled && fields.length < 12 && (
          <Button
            startIcon={<AddIcon />}
            size="small"
            onClick={() =>
              append({
                id: '',
                label: '',
                color: '#' + Math.floor(Math.random() * 0xffffff).toString(16).padStart(6, '0'),
                weight: 10,
                prizeType: 'coins',
                prizeAmount: 100,
                imageUrl: '',
              })
            }
          >
            Add Segment
          </Button>
        )}
      </Box>

      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
        <Typography variant="body2">
          Total weight:{' '}
          <Box component="span" sx={{ fontWeight: 700, color: weightOk ? 'success.main' : 'error.main' }}>
            {totalWeight} / 100
          </Box>
        </Typography>
      </Box>

      {!weightOk && fields.length >= 2 && (
        <Alert severity="error" sx={{ mb: 2 }}>
          Weights must sum to exactly 100. Currently: {totalWeight}
        </Alert>
      )}

      {typeof errors.segments?.message === 'string' && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {errors.segments.message}
        </Alert>
      )}

      {fields.length === 0 && (
        <Typography variant="body2" color="text.secondary" sx={{ py: 2 }}>
          No segments yet. Add at least 2 segments.
        </Typography>
      )}

      {fields.map((field, index) => {
        const prizeType = segments[index]?.prizeType;
        return (
          <Paper key={field.id} variant="outlined" sx={{ p: 2, mb: 1 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1 }}>
              <Typography variant="caption" fontWeight={600}>Segment #{index + 1}</Typography>
              {!disabled && fields.length > 2 && (
                <IconButton size="small" color="error" onClick={() => remove(index)}>
                  <DeleteIcon fontSize="small" />
                </IconButton>
              )}
            </Box>
            <Divider sx={{ mb: 2 }} />
            <Grid container spacing={2}>
              <Grid item xs={12} sm={5}>
                <TextInput name={`segments.${index}.label`} control={control} label="Label *" disabled={disabled} />
              </Grid>
              <Grid item xs={6} sm={2}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <TextInput name={`segments.${index}.color`} control={control} label="Color *" disabled={disabled} />
                  <Box
                    component="input"
                    type="color"
                    disabled={disabled}
                    value={segments[index]?.color ?? '#1976d2'}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                      const el = e.target.closest('form');
                      if (el) return;
                    }}
                    style={{ width: 36, height: 36, border: 'none', cursor: 'pointer', borderRadius: 4 }}
                  />
                </Box>
              </Grid>
              <Grid item xs={6} sm={2}>
                <NumberInput name={`segments.${index}.weight`} control={control} label="Weight (1-100) *" disabled={disabled} />
              </Grid>
              <Grid item xs={6} sm={3}>
                <SelectInput name={`segments.${index}.prizeType`} control={control} label="Prize Type" options={PRIZE_TYPE_OPTIONS} disabled={disabled} />
              </Grid>
              {prizeType !== 'nothing' && (
                <Grid item xs={6} sm={3}>
                  <NumberInput name={`segments.${index}.prizeAmount`} control={control} label="Prize Amount *" disabled={disabled} />
                </Grid>
              )}
              <Grid item xs={12} sm={prizeType !== 'nothing' ? 9 : 12}>
                <TextInput name={`segments.${index}.imageUrl`} control={control} label="Image URL (optional)" disabled={disabled} />
              </Grid>
            </Grid>
          </Paper>
        );
      })}
    </Box>
  );
}
