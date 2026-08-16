import { FlatList, Text } from 'react-native';

import useVacanciesQuery from '@/entities/vacancy/model/useVacanciesQuery';

const VacancyList = () => {
  const { data, fetchNextPage, hasNextPage, isFetchingNextPage } = useVacanciesQuery();

  const vacancies = data?.pages.flat() ?? [];

  return (
    <FlatList
      data={vacancies}
      keyExtractor={(vacancy) => vacancy.id}
      renderItem={({ item }) => <Text>{item.title}</Text>}
      onEndReached={() => {
        if (hasNextPage && !isFetchingNextPage) {
          fetchNextPage();
        }
      }}
      onEndReachedThreshold={0.5}
    />
  );
};

export default VacancyList;
