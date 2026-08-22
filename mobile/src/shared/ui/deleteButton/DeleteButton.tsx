import { Feather } from '@expo/vector-icons'; 
import { TouchableOpacity, StyleSheet } from 'react-native';

interface DeleteButtonProps {
  onPress: () => void;
}

const DeleteButton = ({ onPress }: DeleteButtonProps) => {
  return (
    <TouchableOpacity 
      onPress={onPress} 
      style={styles.button}
      activeOpacity={0.6}
      accessibilityLabel="Удалить"
    >
      <Feather name="trash-2" size={32} color="#000" />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    padding: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default DeleteButton;
