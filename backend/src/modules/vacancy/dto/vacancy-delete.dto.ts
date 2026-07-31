import { z } from 'zod';

import type { RequestWithId } from '../vacancy.types.js';

export const DeleteVacancySchema = z.object({
  id: z.guid(),
});

export type DeleteVacancy = z.infer<typeof DeleteVacancySchema>;

export const deleteVacancyDto = (params: RequestWithId) => {
  return DeleteVacancySchema.parse(params);
};
