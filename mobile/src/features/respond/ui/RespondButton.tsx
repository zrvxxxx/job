import { Pressable, Text } from 'react-native';

import useCreateResponse from '../model/useCreateResponse';

import styles from './RespondButton.styles'

const RespondButton = ({ vacancyId }: { vacancyId: string }) => {
  const { onClick } = useCreateResponse(vacancyId);

  return (
    <Pressable
      onPress={onClick}
      style={({ pressed }) => [
        styles.button,
        pressed && styles.buttonPressed
      ]}
    >
      <Text style={styles.text}>Откликнуться</Text>
    </Pressable>
  );
};

export default RespondButton;
