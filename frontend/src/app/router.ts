import { createBrowserRouter } from 'react-router';

import HomePage from '@/pages/HomePage';

import App from './App';

const router = createBrowserRouter([
  {
    path: '/',
    Component: App,
    children: [
      { index: true, Component: HomePage },
      {
        path: 'register',
        async lazy() {
          const { default: RegisterPage } = await import('@/pages/RegisterPage');
          return { Component: RegisterPage };
        },
      },
    ],
  },
]);

export default router;
