import { useEffect, useRef } from 'react';

import ResponseCard from '@/entities/response';
import useResponsesQuery from '@/entities/response/model/useResponsesQuery';
import tokenStorage from '@/shared/lib/tokenStorage';

import './styles.scss'

const EmployerResponsesList = () => {
  const loadRef = useRef(null);

  const token = tokenStorage.get();

  const { data, fetchNextPage, hasNextPage } = useResponsesQuery(token);

  useEffect(() => {
    const loaderTarget = loadRef.current;
    if (!loaderTarget) {
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      const [entry] = entries;

      if (entry.isIntersecting && hasNextPage) {
        fetchNextPage();
      }
    });

    observer.observe(loaderTarget);

    return () => observer.disconnect();
  }, [fetchNextPage, hasNextPage]);

  const renderResponses = () => {
    const responses = [];

    data?.pages.forEach((page) => {
      page.forEach((response) => {
        const props = {
          responseCreatedAt: response.created_at,
          vacancyTitle: response.vacancy.title,
          vacancyLocation: response.vacancy.location,
          companyName: response.company.name,
          userName: response.user.name,
          userEmail: response.user.email,
        };

        responses.push(<ResponseCard {...props} />);
      });
    });

    return responses;
  };

  if (!data) {
    return;
  }

  return (
    <>
      <header className="employer-responses-list__header">
        <h1 className="employer-responses-list__title">Отклики кандидатов</h1>
        <p className="employer-responses-list__subtitle">
          Здесь отображаются все кандидаты, откликнувшиеся на ваши вакансии.
        </p>
      </header>
      <section className="employer-responses-list__list">
        {renderResponses()}
        <div ref={loadRef} />
      </section>
    </>
  );
};

export default EmployerResponsesList;
