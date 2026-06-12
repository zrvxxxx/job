import { useEffect } from 'react';

import RegisterForm from '@/features/RegisterForm';

import './styles.scss';

const RegisterPage = () => {
  useEffect(() => {
    document.documentElement.classList.add('no-scroll');

    return () => {
      document.documentElement.classList.remove('no-scroll');
    };
  }, []);

  return (
    <main className="register-page__main">
      <RegisterForm />
    </main>
  );
};

export default RegisterPage;
