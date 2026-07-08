import { lazy, Suspense, useEffect } from 'react';

import UserLoginFormSkeleton from '@/features/loginUser/ui/UserLoginFormSkeleton';

import './styles.scss';

const UserLoginForm = lazy(() => import('@/features/loginUser'));

const UserLoginPage = () => {
  useEffect(() => {
    document.documentElement.classList.add('no-scroll');

    return () => {
      document.documentElement.classList.remove('no-scroll');
    };
  }, []);

  return (
    <main className="user-login-page__main">
      <Suspense fallback={<UserLoginFormSkeleton />}>
        <UserLoginForm />
      </Suspense>
    </main>
  );
};

export default UserLoginPage;
