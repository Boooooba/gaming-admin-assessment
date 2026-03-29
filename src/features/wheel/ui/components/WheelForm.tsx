import { Box, Button, Divider, Grid, Paper, Typography } from '@mui/material';
import { useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { wheelFormSchema, type WheelFormValues } from '../../model/schemas';
import { STATUS_OPTIONS, DEFAULT_SEGMENT } from '../../model/constants';
import { TextInput } from '@/shared/ui/components/FormFields/TextInput';
import { SelectInput } from '@/shared/ui/components/FormFields/SelectInput';
import { NumberInput } from '@/shared/ui/components/FormFields/NumberInput';
import { SegmentFieldArray } from './SegmentFieldArray';
import { WheelPreview } from './WheelPreview';
import { ConfirmDialog } from '@/shared/ui/components/ConfirmDialog';
import { useNavigationGuard } from '@/shared/lib/navigation';

interface Props {
  defaultValues?: Partial<WheelFormValues>;
  onSubmit: (values: WheelFormValues) => Promise<void>;
  isSubmitting: boolean;
  submitLabel?: string;
}

export function WheelForm({ defaultValues, onSubmit, isSubmitting, submitLabel = 'Save' }: Props) {
  const {
    control,
    handleSubmit,
    formState: { errors, isDirty },
  } = useForm<WheelFormValues>({
    resolver: zodResolver(wheelFormSchema),
    defaultValues: {
      name: '',
      description: '',
      status: 'draft',
      segments: [
        { ...DEFAULT_SEGMENT, color: '#e94560', weight: 50, label: 'Segment 1' },
        { ...DEFAULT_SEGMENT, color: '#0f3460', weight: 50, label: 'Segment 2' },
      ],
      maxSpinsPerUser: 1,
      spinCost: 0,
      backgroundColor: '#1a1a2e',
      borderColor: '#e94560',
      ...defaultValues,
    },
  });

  const blocker = useNavigationGuard(isDirty && !isSubmitting);

  const segments = useWatch({ control, name: 'segments' }) ?? [];
  const backgroundColor = useWatch({ control, name: 'backgroundColor' }) ?? '#1a1a2e';
  const borderColor = useWatch({ control, name: 'borderColor' }) ?? '#e94560';

  return (
    <>
      <ConfirmDialog
        open={blocker.state === 'blocked'}
        title="Unsaved Changes"
        message="You have unsaved changes. Are you sure you want to leave?"
        confirmLabel="Leave"
        cancelLabel="Stay"
        onConfirm={() => blocker.proceed?.()}
        onCancel={() => blocker.reset?.()}
        confirmColor="warning"
      />

      <Box component="form" onSubmit={handleSubmit(onSubmit)} noValidate>
        <Grid container spacing={3}>
          <Grid item xs={12} md={8}>
            <Paper sx={{ p: 3, mb: 3 }}>
              <Grid container spacing={2}>
                <Grid item xs={12} sm={8}>
                  <TextInput name="name" control={control} label="Name *" />
                </Grid>
                <Grid item xs={12} sm={4}>
                  <SelectInput name="status" control={control} label="Status" options={STATUS_OPTIONS} required />
                </Grid>
                <Grid item xs={12}>
                  <TextInput name="description" control={control} label="Description" multiline rows={2} />
                </Grid>
                <Grid item xs={6} sm={3}>
                  <NumberInput name="maxSpinsPerUser" control={control} label="Max Spins/User *" />
                </Grid>
                <Grid item xs={6} sm={3}>
                  <NumberInput name="spinCost" control={control} label="Spin Cost" />
                </Grid>
                <Grid item xs={6} sm={3}>
                  <Box>
                    <Typography variant="caption" color="text.secondary">Background Color</Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 0.5 }}>
                      <TextInput name="backgroundColor" control={control} label="Hex" />
                    </Box>
                  </Box>
                </Grid>
                <Grid item xs={6} sm={3}>
                  <Box>
                    <Typography variant="caption" color="text.secondary">Border Color</Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 0.5 }}>
                      <TextInput name="borderColor" control={control} label="Hex" />
                    </Box>
                  </Box>
                </Grid>
              </Grid>
            </Paper>

            <Paper sx={{ p: 3, mb: 3 }}>
              <SegmentFieldArray control={control} errors={errors} />
            </Paper>
          </Grid>

          <Grid item xs={12} md={4}>
            <Paper sx={{ p: 3, position: 'sticky', top: 80 }}>
              <Typography variant="subtitle1" fontWeight={600} sx={{ mb: 2 }}>
                Live Preview
              </Typography>
              <Box sx={{ display: 'flex', justifyContent: 'center' }}>
                <WheelPreview
                  segments={segments.map((s) => ({
                    label: s?.label ?? '',
                    color: s?.color ?? '#999',
                    weight: Number(s?.weight) || 0,
                  }))}
                  backgroundColor={backgroundColor}
                  borderColor={borderColor}
                  size={260}
                />
              </Box>
            </Paper>
          </Grid>
        </Grid>

        <Divider sx={{ my: 2 }} />
        <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
          <Button type="submit" variant="contained" disabled={isSubmitting} size="large">
            {isSubmitting ? 'Saving…' : submitLabel}
          </Button>
        </Box>
      </Box>
    </>
  );
}
