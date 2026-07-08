import { useEffect } from 'react';
import { Outlet } from 'react-router';

import initAuth from '@/entities/user/model/initAuth';
import Header from '@/widgets/header';

import './styles/index.scss';

function App() {
  useEffect(() => {
    initAuth();
  }, []);

  return (
    <>
      <Header />
      <Outlet />
    </>
  );
}

export default App;
