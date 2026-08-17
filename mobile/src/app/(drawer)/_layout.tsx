import { Drawer } from 'expo-router/drawer';

export default function DrawerLayout() {
  return (
    <Drawer screenOptions={{
      drawerType: 'slide',
      drawerActiveTintColor: '#007AFF',
    }}>
      <Drawer.Screen
        name="index"
        options={{
          drawerLabel: 'Главная', 
          title: 'JOB',          
        }}
      />
      
      <Drawer.Screen
        name="userRegister"
        options={{
          drawerLabel: 'Регистрация', 
          title: 'Регистрация',          
        }}
      />
    </Drawer>
  );
}