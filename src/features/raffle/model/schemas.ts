import { z } from 'zod';

export const rafflePrizeSchema = z.object({
  id: z.string().optional(),
  name: z.string().min(1, 'Prize name is required'),
  type: z.enum(['coins', 'freeSpin', 'bonus']),
  amount: z.number({ invalid_type_error: 'Amount must be a number' }).min(0),
  quantity: z
    .number({ invalid_type_error: 'Quantity must be a number' })
    .int()
    .min(1, 'Quantity must be at least 1'),
  imageUrl: z.string().optional().default(''),
});

export const raffleFormSchema = z
  .object({
    name: z
      .string()
      .min(3, 'Name must be at least 3 characters')
      .max(80, 'Name must be at most 80 characters'),
    description: z.string().max(500).optional().default(''),
    startDate: z.string().min(1, 'Start date is required'),
    endDate: z.string().min(1, 'End date is required'),
    drawDate: z.string().min(1, 'Draw date is required'),
    status: z.enum(['draft', 'active', 'drawn', 'cancelled']),
    ticketPrice: z
      .number({ invalid_type_error: 'Must be a number' })
      .positive('Ticket price must be positive'),
    maxTicketsPerUser: z
      .number({ invalid_type_error: 'Must be a number' })
      .int()
      .min(1, 'At least 1 ticket per user required'),
    prizes: z
      .array(rafflePrizeSchema)
      .min(1, 'At least one prize is required'),
    totalTicketLimit: z.union([
      z.number().int().positive('Must be a positive number'),
      z.null(),
    ]),
    isUnlimited: z.boolean().optional(),
  })
  .refine((data) => new Date(data.endDate) > new Date(data.startDate), {
    message: 'End date must be after start date',
    path: ['endDate'],
  })
  .refine((data) => new Date(data.drawDate) > new Date(data.endDate), {
    message: 'Draw date must be after end date',
    path: ['drawDate'],
  });

export type RaffleFormValues = z.infer<typeof raffleFormSchema>;
