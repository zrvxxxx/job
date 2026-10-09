import { useEffect } from 'react'; 
import { Outlet } from 'react-router';

import initAuth from '@/entities/user/model/initAuth';
import useThemeStore from '@/features/themeSwitch/model/useThemeStore';
import Header from '@/widgets/header';

import './styles/index.scss';

function App() {
  const theme = useThemeStore((store) => store.theme)
  
  useEffect(() => {
    initAuth();
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  return (
    <>
      <Header />
      <Outlet />
    </>
  );
}

export default App;
