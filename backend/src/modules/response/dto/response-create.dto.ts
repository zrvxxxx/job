import z from 'zod';

export const ResponseCreateSchema = z.object({
  id: z.uuid(),
});

export type ResponseCreate = z.infer<typeof ResponseCreateSchema>;

export const responseCreateDto = (data: ResponseCreate) => {
  return ResponseCreateSchema.parse(data);
};
