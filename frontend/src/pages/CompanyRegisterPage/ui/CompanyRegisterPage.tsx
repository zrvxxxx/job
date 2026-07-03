import { lazy, Suspense, useEffect } from "react";

import CompanyRegisterFormSkeleton from "@/features/registerCompany/ui/CompanyRegisterFormSkeleton";

import './styles.scss'

const CompanyRegisterForm = lazy(() => import('@/features/registerCompany'))

const CompanyRegisterPage = () => {
  useEffect(() => {
    document.documentElement.classList.add('no-scroll');

    return () => {
      document.documentElement.classList.remove('no-scroll');
    };
  }, []);

  return (
    <main className="company-register-page__main">
        <Suspense fallback={<CompanyRegisterFormSkeleton />}>
            <CompanyRegisterForm />
        </Suspense>
    </main>
  );
}

export default CompanyRegisterPage