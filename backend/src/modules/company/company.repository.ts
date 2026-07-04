import type { Pool } from "pg";

class CompanyRepository {
    constructor(private readonly pool: Pool) {}
}

export default CompanyRepository