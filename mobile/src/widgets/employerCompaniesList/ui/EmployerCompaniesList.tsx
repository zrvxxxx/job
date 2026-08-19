import { View, Text } from 'react-native';

import CompanyCard from '@/entities/company';
import type { Company } from '@/entities/company/model/types';
import useMyCompaniesQuery from '@/entities/company/model/useMyCompaniesQuery';
import CreateLink from '@/shared/ui/createLink';
import MainLink from '@/shared/ui/mainLink';

import styles from './EmployerCompaniesList.styles';

export default function EmployerCompaniesList() {
  const companiesQuery = useMyCompaniesQuery();

  const renderCompanies = () => {
    return companiesQuery.data?.map((company: Company) => (
      <CompanyCard company={company} key={company.id}>
        <MainLink to={`/company/${company.id}/settings`}>Настройки</MainLink>
      </CompanyCard>
    ));
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Мои компании:</Text>
        <CreateLink to="/(drawer)/CompanyRegister" />
      </View>
      <View style={styles.list}>{renderCompanies()}</View>
    </View>
  );
}
