import { useEffect } from "react";

import CompanyRegisterForm from "@/features/registerCompany";

import './styles.scss'

const CompanyRegisterPage = () => {
  useEffect(() => {
    document.documentElement.classList.add('no-scroll');

    return () => {
      document.documentElement.classList.remove('no-scroll');
    };
  }, []);

  return (
    <main className="company-register-page__main">
        <CompanyRegisterForm />
    </main>
  );
}

export default CompanyRegisterPage