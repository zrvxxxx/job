import { Link } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Job Board</Text>

      <Text style={styles.subtitle}>
        Найди работу своей мечты
      </Text>

      <Link href="/vacancy/[id]" style={styles.link}>
        Открыть вакансию
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
  },

  title: {
    fontSize: 32,
    fontWeight: '700',
  },

  subtitle: {
    marginTop: 8,
    fontSize: 16,
  },

  link: {
    marginTop: 24,
    fontSize: 18,
  },
});