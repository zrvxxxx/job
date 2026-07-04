import type { Pool } from "pg";
import type { CompanyRegister } from "./dto/company-register.dto.js";

class CompanyRepository {
    constructor(private readonly pool: Pool) {}

    async create({ name, email, password }: CompanyRegister) {
        const query = 'INSERT INTO companies (name, email, password) VALUES ($1, $2, $3) RETURNING *' 
        const { rows } = await this.pool.query(query, [name, email, password])
        return rows[0]
    }
}

export default CompanyRepository