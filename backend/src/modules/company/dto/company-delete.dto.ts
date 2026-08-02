import { z } from 'zod';

import type { GetRequest } from '../company.types.js';

export const DeleteCompanySchema = z.object({
  id: z.guid(),
});

export type DeleteCompany = z.infer<typeof DeleteCompanySchema>;

export const deleteCompanyDto = (params: GetRequest) => {
  return DeleteCompanySchema.parse(params);
};
