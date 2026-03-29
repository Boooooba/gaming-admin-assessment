import { z } from 'zod';

const hexColorRegex = /^#([0-9A-Fa-f]{3}|[0-9A-Fa-f]{6})$/;

export const wheelSegmentSchema = z
  .object({
    id: z.string().optional(),
    label: z.string().min(1, 'Label is required'),
    color: z
      .string()
      .regex(hexColorRegex, 'Must be a valid hex color (e.g. #FF0000)'),
    weight: z
      .number({ invalid_type_error: 'Weight must be a number' })
      .min(1, 'Weight must be at least 1')
      .max(100, 'Weight must be at most 100'),
    prizeType: z.enum(['coins', 'freeSpin', 'bonus', 'nothing']),
    prizeAmount: z.number({ invalid_type_error: 'Prize amount must be a number' }).min(0),
    imageUrl: z.string().optional().default(''),
  })
  .refine(
    (seg) =>
      seg.prizeType === 'nothing' ? seg.prizeAmount === 0 : seg.prizeAmount > 0,
    {
      message: 'Amount must be 0 for "nothing" prizes, and > 0 otherwise',
      path: ['prizeAmount'],
    }
  );

export const wheelFormSchema = z
  .object({
    name: z
      .string()
      .min(3, 'Name must be at least 3 characters')
      .max(80, 'Name must be at most 80 characters'),
    description: z.string().max(500).optional().default(''),
    status: z.enum(['draft', 'active', 'inactive']),
    segments: z
      .array(wheelSegmentSchema)
      .min(2, 'At least 2 segments required')
      .max(12, 'Maximum 12 segments allowed'),
    maxSpinsPerUser: z
      .number({ invalid_type_error: 'Must be a number' })
      .int()
      .min(1, 'At least 1 spin per user'),
    spinCost: z
      .number({ invalid_type_error: 'Must be a number' })
      .min(0, 'Spin cost must be ≥ 0'),
    backgroundColor: z
      .string()
      .regex(hexColorRegex, 'Must be a valid hex color'),
    borderColor: z
      .string()
      .regex(hexColorRegex, 'Must be a valid hex color'),
  })
  .refine(
    (data) => {
      const total = data.segments.reduce((sum, s) => sum + s.weight, 0);
      return total === 100;
    },
    {
      message: 'All segment weights must sum to exactly 100',
      path: ['segments'],
    }
  );

export type WheelFormValues = z.infer<typeof wheelFormSchema>;
