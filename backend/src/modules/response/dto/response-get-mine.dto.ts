import z from 'zod';

export const ResponseGetMineSchema = z.object({
  limit: z.coerce.number().int().positive().max(100).default(20),
  offset: z.coerce.number().int().min(0).default(0),
});

export type ResponseGetMine = z.infer<typeof ResponseGetMineSchema>;

export const responseGetMineDto = (query: unknown): ResponseGetMine => {
  return ResponseGetMineSchema.parse(query);
};
