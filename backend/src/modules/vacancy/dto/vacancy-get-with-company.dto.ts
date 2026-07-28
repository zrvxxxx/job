import { z } from 'zod';

import type { GetWithCompanyRequest } from '../vacancy.types.js';

export const GetVacancyByIdSchema = z.object({
  id: z.guid(),
});

export type GetVacancyById = z.infer<typeof GetVacancyByIdSchema>;

export const getVacancyByIdDto = (params: GetWithCompanyRequest) => {
  return GetVacancyByIdSchema.parse(params);
};
