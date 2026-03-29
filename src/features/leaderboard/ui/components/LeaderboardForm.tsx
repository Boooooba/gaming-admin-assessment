import { Box, Button, Divider, Grid, Paper } from '@mui/material';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import type { Leaderboard } from '../../model/types';
import {
  leaderboardFormSchema,
  type LeaderboardFormValues,
} from '../../model/schemas';
import {
  STATUS_OPTIONS,
  SCORING_TYPE_OPTIONS,
  DEFAULT_PRIZE,
} from '../../model/constants';
import { TextInput } from '@/shared/ui/components/FormFields/TextInput';
import { SelectInput } from '@/shared/ui/components/FormFields/SelectInput';
import { NumberInput } from '@/shared/ui/components/FormFields/NumberInput';
import { DatePickerInput } from '@/shared/ui/components/FormFields/DatePickerInput';
import { PrizeFieldArray } from './PrizeFieldArray';
import { ConfirmDialog } from '@/shared/ui/components/ConfirmDialog';
import { useNavigationGuard } from '@/shared/lib/navigation';

interface Props {
  defaultValues?: Partial<LeaderboardFormValues>;
  onSubmit: (values: LeaderboardFormValues) => Promise<void>;
  isSubmitting: boolean;
  existing?: Leaderboard;
  submitLabel?: string;
}

export function LeaderboardForm({
  defaultValues,
  onSubmit,
  isSubmitting,
  submitLabel = 'Save',
}: Props) {
  const {
    control,
    handleSubmit,
    watch,
    formState: { errors, isDirty },
  } = useForm<LeaderboardFormValues>({
    resolver: zodResolver(leaderboardFormSchema),
    defaultValues: {
      title: '',
      description: '',
      startDate: '',
      endDate: '',
      status: 'draft',
      scoringType: 'points',
      prizes: [{ ...DEFAULT_PRIZE }],
      maxParticipants: 100,
      ...defaultValues,
    },
  });

  const blocker = useNavigationGuard(isDirty && !isSubmitting);
  const startDate = watch('startDate');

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
        <Paper sx={{ p: 3, mb: 3 }}>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={8}>
              <TextInput
                name="title"
                control={control}
                label="Title *"
                error={!!errors.title}
              />
            </Grid>
            <Grid item xs={12} sm={4}>
              <SelectInput
                name="status"
                control={control}
                label="Status"
                options={STATUS_OPTIONS}
                required
              />
            </Grid>
            <Grid item xs={12}>
              <TextInput
                name="description"
                control={control}
                label="Description"
                multiline
                rows={3}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <DatePickerInput
                name="startDate"
                control={control}
                label="Start Date *"
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <DatePickerInput
                name="endDate"
                control={control}
                label="End Date *"
                minDateTime={startDate}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <SelectInput
                name="scoringType"
                control={control}
                label="Scoring Type"
                options={SCORING_TYPE_OPTIONS}
                required
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <NumberInput
                name="maxParticipants"
                control={control}
                label="Max Participants *"
              />
            </Grid>
          </Grid>
        </Paper>

        <Paper sx={{ p: 3, mb: 3 }}>
          <PrizeFieldArray control={control} errors={errors} />
        </Paper>

        <Divider sx={{ mb: 2 }} />
        <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 2 }}>
          <Button
            type="submit"
            variant="contained"
            disabled={isSubmitting}
            size="large"
          >
            {isSubmitting ? 'Saving…' : submitLabel}
          </Button>
        </Box>
      </Box>
    </>
  );
}
