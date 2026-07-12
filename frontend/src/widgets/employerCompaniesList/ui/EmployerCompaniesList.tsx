import CompanyCard from "@/entities/company"
import type { Company } from "@/entities/company/model/types"
import useMyCompanyQuery from "@/entities/company/model/useMyCompaniesQuery"
import tokenStorage from "@/shared/lib/tokenStorage"

import './styles.scss'

const EmployerCompaniesList = () => {
  const token = tokenStorage.get()

  const companiesQuery = useMyCompanyQuery(token as string)

  const renderCompanies = () => {
    return companiesQuery.data?.map((company: Company) => {
      return (
        <CompanyCard company={company} key={company.id} />
      )
    })
  }

  return (
    <section className="employer-dashboard__companies">
      <h2>Мои компании:</h2>
      <div className='employer-dashboard__my-companies'>
        {renderCompanies()}
      </div>
    </section>
  )
}

export default EmployerCompaniesList