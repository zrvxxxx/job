import { createBrowserRouter } from 'react-router';

import App from './App';

import HomePage from '@/pages/HomePage';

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
