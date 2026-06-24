import { lazy, Suspense, useEffect } from 'react';

import LoginFormSkeleton from '@/features/login/ui/LoginFormSkeleton';

import './styles.scss';

const LoginForm = lazy(() => import('@/features/login'));

const LoginPage = () => {
  useEffect(() => {
    document.documentElement.classList.add('no-scroll');

    return () => {
      document.documentElement.classList.remove('no-scroll');
    };
  }, []);

  return (
    <main className="login-page__main">
      <Suspense fallback={<LoginFormSkeleton />}>
        <LoginForm />
      </Suspense>
    </main>
  );
};

export default LoginPage;
