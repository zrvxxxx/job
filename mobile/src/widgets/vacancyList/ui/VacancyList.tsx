import { FlatList } from 'react-native';

import VacancyCard from '@/entities/vacancy';
import useVacanciesQuery from '@/entities/vacancy/model/useVacanciesQuery';
import RespondButton from '@/features/respond';
import MainLink from '@/shared/ui/mainLink';

import styles from './VacancyList.styles';

const VacancyList = () => {
  const { data, fetchNextPage, hasNextPage, isFetchingNextPage } = useVacanciesQuery();

  const vacancies = data?.pages.flat() ?? [];

  return (
    <FlatList
      style={styles.list}
      data={vacancies}
      keyExtractor={(vacancy) => vacancy.id}
      renderItem={({ item }) => {
        return (
          <VacancyCard vacancy={item}>
            <RespondButton vacancyId={ item.id } />
            <MainLink to={`/vacancy/${item.id}`}>Подробнее</MainLink>
          </VacancyCard>
        );
      }}
      onEndReached={() => {
        if (hasNextPage && !isFetchingNextPage) {
          fetchNextPage();
        }
      }}
      onEndReachedThreshold={0.5}
      contentContainerStyle={{ gap: 16 }}
    />
  );
};

export default VacancyList;
