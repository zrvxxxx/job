import type CompanyRepository from "./company.repository.js";

class CompanyService {
    constructor(private readonly companyRepository: CompanyRepository) {}
}

export default CompanyService