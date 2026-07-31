import { z } from 'zod';

import type { RequestWithId } from '../vacancy.types.js';

export const GetVacancyByIdSchema = z.object({
  id: z.guid(),
});

export type GetVacancyById = z.infer<typeof GetVacancyByIdSchema>;

export const getVacancyByIdDto = (params: RequestWithId) => {
  return GetVacancyByIdSchema.parse(params);
};
