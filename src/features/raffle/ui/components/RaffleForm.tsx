import {
  Box,
  Button,
  Checkbox,
  Divider,
  FormControlLabel,
  Grid,
  Paper,
} from '@mui/material';
import { useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { raffleFormSchema, type RaffleFormValues } from '../../model/schemas';
import { STATUS_OPTIONS } from '../../model/constants';
import { TextInput } from '@/shared/ui/components/FormFields/TextInput';
import { SelectInput } from '@/shared/ui/components/FormFields/SelectInput';
import { NumberInput } from '@/shared/ui/components/FormFields/NumberInput';
import { DatePickerInput } from '@/shared/ui/components/FormFields/DatePickerInput';
import { RafflePrizeFieldArray } from './RafflePrizeFieldArray';
import { ConfirmDialog } from '@/shared/ui/components/ConfirmDialog';
import { useNavigationGuard } from '@/shared/lib/navigation';
import type { Raffle } from '../../model/types';

interface Props {
  defaultValues?: Partial<RaffleFormValues>;
  onSubmit: (values: RaffleFormValues) => Promise<void>;
  isSubmitting: boolean;
  existing?: Raffle;
  submitLabel?: string;
}

export function RaffleForm({
  defaultValues,
  onSubmit,
  isSubmitting,
  existing,
  submitLabel = 'Save',
}: Props) {
  const isDrawn = existing?.status === 'drawn';

  const {
    control,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isDirty },
  } = useForm<RaffleFormValues>({
    resolver: zodResolver(raffleFormSchema),
    defaultValues: {
      name: '',
      description: '',
      startDate: '',
      endDate: '',
      drawDate: '',
      status: 'draft',
      ticketPrice: 100,
      maxTicketsPerUser: 10,
      prizes: [{ id: '', name: '', type: 'coins', amount: 0, quantity: 1, imageUrl: '' }],
      totalTicketLimit: null,
      isUnlimited: false,
      ...defaultValues,
    },
  });

  const blocker = useNavigationGuard(isDirty && !isSubmitting);
  const startDate = watch('startDate');
  const endDate = watch('endDate');
  const isUnlimited = watch('isUnlimited');

  useWatch({ control, name: 'isUnlimited' });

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
              <TextInput name="name" control={control} label="Name *" disabled={isDrawn} />
            </Grid>
            <Grid item xs={12} sm={4}>
              <SelectInput
                name="status"
                control={control}
                label="Status"
                options={STATUS_OPTIONS}
                disabled={isDrawn}
                required
              />
            </Grid>
            <Grid item xs={12}>
              <TextInput name="description" control={control} label="Description" multiline rows={3} disabled={isDrawn} />
            </Grid>
            <Grid item xs={12} sm={4}>
              <DatePickerInput name="startDate" control={control} label="Start Date *" disabled={isDrawn} />
            </Grid>
            <Grid item xs={12} sm={4}>
              <DatePickerInput name="endDate" control={control} label="End Date *" disabled={isDrawn} minDateTime={startDate} />
            </Grid>
            <Grid item xs={12} sm={4}>
              <DatePickerInput name="drawDate" control={control} label="Draw Date *" disabled={isDrawn} minDateTime={endDate} />
            </Grid>
            <Grid item xs={6} sm={3}>
              <NumberInput name="ticketPrice" control={control} label="Ticket Price *" disabled={isDrawn} />
            </Grid>
            <Grid item xs={6} sm={3}>
              <NumberInput name="maxTicketsPerUser" control={control} label="Max Tickets/User *" disabled={isDrawn} />
            </Grid>
            <Grid item xs={12} sm={6}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, pt: 0.5 }}>
                <FormControlLabel
                  control={
                    <Checkbox
                      checked={!!isUnlimited}
                      onChange={(e) => {
                        const checked = e.target.checked;
                        setValue('isUnlimited', checked);
                        setValue('totalTicketLimit', checked ? null : 1000);
                      }}
                      disabled={isDrawn}
                    />
                  }
                  label="Unlimited tickets"
                />
                {!isUnlimited && (
                  <NumberInput
                    name="totalTicketLimit"
                    control={control}
                    label="Total Ticket Limit"
                    disabled={isDrawn || !!isUnlimited}
                  />
                )}
              </Box>
              {errors.totalTicketLimit && (
                <Box component="span" sx={{ color: 'error.main', fontSize: '0.75rem' }}>
                  {errors.totalTicketLimit.message}
                </Box>
              )}
            </Grid>
          </Grid>
        </Paper>

        <Paper sx={{ p: 3, mb: 3 }}>
          <RafflePrizeFieldArray control={control} errors={errors} disabled={isDrawn} />
        </Paper>

        {isDrawn && (
          <Box sx={{ mb: 2, p: 2, bgcolor: 'warning.light', borderRadius: 1 }}>
            This raffle has been drawn and cannot be edited.
          </Box>
        )}

        {!isDrawn && (
          <>
            <Divider sx={{ mb: 2 }} />
            <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 2 }}>
              <Button type="submit" variant="contained" disabled={isSubmitting} size="large">
                {isSubmitting ? 'Saving…' : submitLabel}
              </Button>
            </Box>
          </>
        )}
      </Box>
    </>
  );
}
