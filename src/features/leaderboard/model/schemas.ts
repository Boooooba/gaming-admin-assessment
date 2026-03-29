import { z } from 'zod';

export const leaderboardPrizeSchema = z.object({
  id: z.string().optional(),
  rank: z.number({ invalid_type_error: 'Rank must be a number' }).min(1),
  name: z.string().min(1, 'Prize name is required'),
  type: z.enum(['coins', 'freeSpin', 'bonus']),
  amount: z.number({ invalid_type_error: 'Amount must be a number' }).min(0, 'Amount must be ≥ 0'),
  imageUrl: z.string().optional().default(''),
});

export const leaderboardFormSchema = z
  .object({
    title: z
      .string()
      .min(3, 'Title must be at least 3 characters')
      .max(100, 'Title must be at most 100 characters'),
    description: z.string().max(500).optional().default(''),
    startDate: z.string().min(1, 'Start date is required'),
    endDate: z.string().min(1, 'End date is required'),
    status: z.enum(['draft', 'active', 'completed']),
    scoringType: z.enum(['points', 'wins', 'wagered']),
    prizes: z
      .array(leaderboardPrizeSchema)
      .min(1, 'At least one prize is required'),
    maxParticipants: z
      .number({ invalid_type_error: 'Must be a number' })
      .int('Must be an integer')
      .min(2, 'At least 2 participants required'),
  })
  .refine((data) => new Date(data.endDate) > new Date(data.startDate), {
    message: 'End date must be after start date',
    path: ['endDate'],
  })
  .refine(
    (data) => {
      const sorted = [...data.prizes].sort((a, b) => a.rank - b.rank);
      return sorted.every((p, i) => p.rank === i + 1);
    },
    { message: 'Prize ranks must be sequential starting from 1 (e.g. 1, 2, 3)', path: ['prizes'] }
  );

export type LeaderboardFormValues = z.infer<typeof leaderboardFormSchema>;
