import { StyleSheet, Text, View } from 'react-native';

export default function VacancyScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Frontend Developer</Text>

      <Text style={styles.company}>
        Job Board Company
      </Text>

      <Text style={styles.description}>
        Здесь будет описание вакансии.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },

  title: {
    fontSize: 28,
    fontWeight: '700',
  },

  company: {
    marginTop: 8,
    fontSize: 18,
  },

  description: {
    marginTop: 24,
    fontSize: 16,
    lineHeight: 24,
  },
});