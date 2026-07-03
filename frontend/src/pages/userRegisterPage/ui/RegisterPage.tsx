import { lazy, Suspense, useEffect } from 'react';

import RegisterFormSkeleton from '@/features/registerUser/ui/RegisterFormSkeleton';

import './styles.scss';

const RegisterForm = lazy(() => import('@/features/registerUser'));

const RegisterPage = () => {
  useEffect(() => {
    document.documentElement.classList.add('no-scroll');

    return () => {
      document.documentElement.classList.remove('no-scroll');
    };
  }, []);

  return (
    <main className="register-page__main">
      <Suspense fallback={<RegisterFormSkeleton />}>
        <RegisterForm />
      </Suspense>
    </main>
  );
};

export default RegisterPage;
