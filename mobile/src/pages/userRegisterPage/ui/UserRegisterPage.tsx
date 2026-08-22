import { View } from 'react-native';

import UserRegisterForm from '@/features/registerUser';

const UserRegisterPage = () => {
  return (
    <View style={{ flex: 1 }}>
      <UserRegisterForm />
    </View>
  );
};

export default UserRegisterPage;
