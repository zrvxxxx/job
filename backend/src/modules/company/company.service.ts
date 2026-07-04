import type CompanyRepository from "./company.repository.js";
import type { CompanyRegister } from "./dto/company-register.dto.js";

class CompanyService {
    constructor(private readonly companyRepository: CompanyRepository) {}

    async register(registerData: CompanyRegister) {
        return this.companyRepository.create(registerData)
    }
}

export default CompanyService