import { Link } from 'expo-router';
import { StyleSheet } from 'react-native';

interface MainLinkProps {
  to: string;
  children?: React.ReactNode;
}

export default function MainLink({ to, children }: MainLinkProps) {
  return (
    <Link href={to as any} style={styles.mainLink}>
      {children}
    </Link>
  );
}

const styles = StyleSheet.create({
  mainLink: {
    color: '#007AFF',
    fontSize: 15,
    fontWeight: '600',
    paddingVertical: 6,
  },
});
