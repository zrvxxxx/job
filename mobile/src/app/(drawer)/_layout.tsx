import { Drawer } from 'expo-router/drawer';

import useUserStore from '@/entities/user/model/useUserStore';

export default function DrawerLayout() {
  const user = useUserStore((store) => store.user);

  return (
    <Drawer
      screenOptions={{
        drawerType: 'slide',
        drawerActiveTintColor: '#007AFF',
      }}
    >
      <Drawer.Screen
        name="index"
        options={{
          drawerLabel: 'Главная',
          title: 'JOB',
        }}
      />

      <Drawer.Screen
        name="EmployerDashboard"
        options={{
          drawerItemStyle: !user ? { display: 'none' } : undefined,
          drawerLabel: 'Меню работодателя',
          title: 'Меню работодателя',
        }}
      />
      
      <Drawer.Screen
        name="EmployerResponses"
        options={{
          drawerItemStyle: !user ? { display: 'none' } : undefined,
          drawerLabel: 'Отклики на меня',
          title: 'Отклики на меня',
        }}
      />

      <Drawer.Screen
        name="UserRegister"
        options={{
          drawerItemStyle: user ? { display: 'none' } : undefined,
          drawerLabel: 'register',
          title: 'Регистрация',
        }}
      />

      <Drawer.Screen
        name="UserLogin"
        options={{
          drawerItemStyle: user ? { display: 'none' } : undefined,
          drawerLabel: 'login',
          title: 'Вход',
        }}
      />
    </Drawer>
  );
}
