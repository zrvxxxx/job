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
        path: 'user',
        children: [
          {
            path: 'register',
            async lazy() {
              const { default: RegisterPage } = await import('@/pages/RegisterPage');
              return { Component: RegisterPage };
            },
          },
          {
            path: 'login',
            async lazy() {
              const { default: LoginPage } = await import('@/pages/LoginPage');
              return { Component: LoginPage };
            },
          },
        ],
      },
      {
        path: 'company',
        children: [
          {
            path: 'register',
            async lazy() {
              const { default: CompanyRegisterPage } = await import('@/pages/CompanyRegisterPage');
              return { Component: CompanyRegisterPage };
            },
          },
        ],
      },
    ],
  },
]);

export default router;
