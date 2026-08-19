import { Ionicons } from '@expo/vector-icons'; 
import { Link } from 'expo-router';
import { StyleSheet, TouchableOpacity } from 'react-native';

interface CreateLinkProps {
  to: string;
}

export default function CreateLink({ to }: CreateLinkProps) {
  return (
    <Link href={to as any} asChild>
      <TouchableOpacity style={styles.createButton} activeOpacity={0.7}>
        <Ionicons name="add" size={24} color="#fff" />
      </TouchableOpacity>
    </Link>
  );
}

const styles = StyleSheet.create({
  createButton: {
    backgroundColor: '#007AFF',
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 3,
    elevation: 3,
  },
});
