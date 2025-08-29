import { z } from 'zod';

// Counter schema
export const counterSchema = z.object({
  id: z.number(),
  name: z.string(),
  count: z.number().int(),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date()
});

export type Counter = z.infer<typeof counterSchema>;

// Input schema for creating a counter
export const createCounterInputSchema = z.object({
  name: z.string().min(1), // Counter name must be non-empty
  count: z.number().int().optional().default(0) // Default count is 0
});

export type CreateCounterInput = z.infer<typeof createCounterInputSchema>;

// Input schema for incrementing a counter
export const incrementCounterInputSchema = z.object({
  id: z.number()
});

export type IncrementCounterInput = z.infer<typeof incrementCounterInputSchema>;

// Input schema for getting a specific counter
export const getCounterInputSchema = z.object({
  id: z.number()
});

export type GetCounterInput = z.infer<typeof getCounterInputSchema>;