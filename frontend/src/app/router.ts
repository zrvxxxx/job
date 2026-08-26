import { createBrowserRouter } from 'react-router';

import HomePage from '@/pages/homePage';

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
              const { default: RegisterPage } = await import('@/pages/userRegisterPage');
              return { Component: RegisterPage };
            },
          },
          {
            path: 'login',
            async lazy() {
              const { default: LoginPage } = await import('@/pages/userLoginPage');
              return { Component: LoginPage };
            },
          },
          {
            path: 'notifications',
            async lazy() {
              const { default: UserNotificationsPage } =
                await import('@/pages/userNotificationsPage');
              return { Component: UserNotificationsPage };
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
              const { default: CompanyRegisterPage } = await import('@/pages/companyRegisterPage');
              return { Component: CompanyRegisterPage };
            },
          },
          {
            path: ':id',
            children: [
              {
                index: true,
                async lazy() {
                  const { default: companyPage } = await import('@/pages/companyPage');
                  return { Component: companyPage };
                },
              },
              {
                path: 'settings',
                async lazy() {
                  const { default: companySettingsPage } =
                    await import('@/pages/companySettingsPage');
                  return { Component: companySettingsPage };
                },
              },
            ],
          },
        ],
      },
      {
        path: 'vacancy',
        children: [
          {
            path: 'create',
            async lazy() {
              const { default: VacancyCreatePage } = await import('@/pages/vacancyCreatePage');
              return { Component: VacancyCreatePage };
            },
          },
          {
            path: ':id',
            children: [
              {
                index: true,
                async lazy() {
                  const { default: VacancyPage } = await import('@/pages/vacancyPage');
                  return { Component: VacancyPage };
                },
              },
              {
                path: 'settings',
                async lazy() {
                  const { default: VacancySettingsPage } =
                    await import('@/pages/vacancySettingsPage');
                  return { Component: VacancySettingsPage };
                },
              },
            ],
          },
        ],
      },
      {
        path: 'employer',
        children: [
          {
            index: true,
            async lazy() {
              const { default: EmployerDashboardPage } =
                await import('@/pages/employerDashboardPage');
              return { Component: EmployerDashboardPage };
            },
          },
          {
            path: 'get-started',
            async lazy() {
              const { default: EmployerGetStartedPage } =
                await import('@/pages/employerGetStartedPage');
              return { Component: EmployerGetStartedPage };
            },
          },
          {
            path: 'responses',
            async lazy() {
              const { default: EmployerResponsesPage } =
                await import('@/pages/employerResponsesPage');
              return { Component: EmployerResponsesPage };
            },
          },
        ],
      },
      {
        path: '*',
        async lazy() {
          const { default: NotFoundPage } = await import('@/pages/notFoundPage');
          return { Component: NotFoundPage };
        },
      },
    ],
  },
]);

export default router;
