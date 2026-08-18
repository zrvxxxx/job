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
        name="UserRegister"
        options={{
          drawerLabel: 'register', 
          title: 'Регистрация',          
        }}
      />
      
      <Drawer.Screen
        name="UserLogin"
        options={{
          drawerLabel: 'login', 
          title: 'Вход',          
        }}
      />
    </Drawer>
  );
}