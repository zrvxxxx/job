import z from 'zod';

import type { GetRequest } from '../company.types.js';

export const GetCompanySchema = z.object({
  id: z.guid(),
});

export type GetCompany = z.infer<typeof GetCompanySchema>;

export const getCompanyDto = (params: GetRequest) => {
  return GetCompanySchema.parse(params);
};
