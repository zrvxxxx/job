import { View, Text } from 'react-native';

import VacancyCard from '@/entities/vacancy';
import type { VacancyWithCompanyName } from '@/entities/vacancy/model/types';
import useMyVacanciesQuery from '@/entities/vacancy/model/useMyVacanciesQuery';
import CreateLink from '@/shared/ui/createLink';
import MainLink from '@/shared/ui/mainLink';

import styles from './EmployerVacanciesList.styles';

export default function EmployerVacanciesList() {
  const vacanciesQuery = useMyVacanciesQuery();

  const renderVacancies = () => {
    return vacanciesQuery.data?.map((vacancy: VacancyWithCompanyName) => (
      <VacancyCard vacancy={vacancy} key={vacancy.id}>
        <MainLink to={`/vacancy/${vacancy.id}/settings`}>Настройки</MainLink>
      </VacancyCard>
    ));
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Мои вакансии:</Text>
        <CreateLink to="/(drawer)/VacancyCreate" />
      </View>
      <View style={styles.list}>{renderVacancies()}</View>
    </View>
  );
}
