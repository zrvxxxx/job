import z from 'zod';

export const GetMineSchema = z.object({
  limit: z.coerce.number().int().positive().max(100).default(20),
  offset: z.coerce.number().int().min(0).default(0),
});

export type GetMine = z.infer<typeof GetMineSchema>;

export const GetMineDto = (query: unknown): GetMine => {
  return GetMineSchema.parse(query);
};
