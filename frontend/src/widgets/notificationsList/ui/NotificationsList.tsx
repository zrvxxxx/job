import { useEffect, useRef } from 'react';

import NotificationCard from '@/entities/notification';
import type { Notification } from '@/entities/notification/model/types';
import useMyNotitficationsQuery from '@/entities/notification/model/useMyNotificationsQuery';

import './styles.scss';

const NotificationsList = () => {
  const loaderRef = useRef(null);

  const { data, fetchNextPage, hasNextPage } = useMyNotitficationsQuery();

  const renderNotifications = () => {
    const notifications = data?.pages?.flat();

    return notifications?.map((notification: Notification) => (
      <NotificationCard key={notification.id} {...notification} />
    ));
  };

  useEffect(() => {
    const loaderTarget = loaderRef.current;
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

  if (!data) {
    return null;
  }

  return (
    <div>
      <h2 className="notifications-list__title">Уведомления</h2>

      <section className="notifications-list__list">
        {renderNotifications()}
        <div ref={loaderRef}></div>
      </section>
    </div>
  );
};

export default NotificationsList;
