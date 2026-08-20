import { FlatList, View, Text, StyleSheet, ActivityIndicator } from 'react-native';

import ResponseCard from '@/entities/response';
import useResponsesQuery from '@/entities/response/model/useResponsesQuery';

export default function EmployerResponsesList() {
  const { data, fetchNextPage, hasNextPage, isFetchingNextPage } = useResponsesQuery();

  const flatResponses = data?.pages.flatMap((page) => page ?? []) || [];

  const renderHeader = () => (
    <View style={styles.header}>
      <Text style={styles.title}>Отклики кандидатов</Text>
      <Text style={styles.subtitle}>
        Здесь отображаются все кандидаты, откликнувшиеся на ваши вакансии.
      </Text>
    </View>
  );

  const renderFooter = () => {
    if (!isFetchingNextPage) {
      return null;
    }
    return (
      <View style={styles.footerLoader}>
        <ActivityIndicator size="small" color="#007AFF" />
      </View>
    );
  };

  return (
    <FlatList
      data={flatResponses}
      keyExtractor={(item, index) => `${item.created_at}-${index}`}
      contentContainerStyle={styles.listContent}

      renderItem={({ item }) => (
        <ResponseCard
          responseCreatedAt={item.created_at}
          vacancyTitle={item.vacancy.title}
          vacancyLocation={item.vacancy.location}
          companyName={item.company.name}
          userName={item.user.name}
          userEmail={item.user.email}
        />
      )}

      ListHeaderComponent={renderHeader}
      ListFooterComponent={renderFooter}
      onEndReached={() => {
        if (hasNextPage && !isFetchingNextPage) {
          fetchNextPage();
        }
      }}
      onEndReachedThreshold={0.5}
    />
  );
}

const styles = StyleSheet.create({
  listContent: {
    padding: 16,
    gap: 12,
  },
  header: {
    marginBottom: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1a1a1a',
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
  footerLoader: {
    paddingVertical: 16,
    alignItems: 'center',
  },
});
