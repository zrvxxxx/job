import { Outlet } from 'react-router';

import Header from '@/widgets/Header';

import './styles/index.scss';

function App() {
  return (
    <>
      <Header />
      <Outlet />
    </>
  );
}

export default App;
