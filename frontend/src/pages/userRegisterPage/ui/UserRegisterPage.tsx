import { lazy, Suspense, useEffect } from 'react';

import UserRegisterFormSkeleton from '@/features/registerUser/ui/UserRegisterFormSkeleton';

import './styles.scss';

const UserRegisterForm = lazy(() => import('@/features/registerUser'));

const UserRegisterPage = () => {
  useEffect(() => {
    document.documentElement.classList.add('no-scroll');

    return () => {
      document.documentElement.classList.remove('no-scroll');
    };
  }, []);

  return (
    <main className="user-register-page__main">
      <Suspense fallback={<UserRegisterFormSkeleton />}>
        <UserRegisterForm />
      </Suspense>
    </main>
  );
};

export default UserRegisterPage;
