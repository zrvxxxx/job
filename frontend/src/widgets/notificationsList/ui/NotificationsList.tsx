import NotificationCard from "@/entities/notification";
import type { Notification } from "@/entities/notification/model/types";
import useMyNotitficationsQuery from "@/entities/notification/model/useMyNotificationsQuery";

import './styles.scss'

const NotificationsList = () => {
  const { data } = useMyNotitficationsQuery()

  const renderNotifications = () => {
    const notifications = data?.pages?.flat()

    return notifications?.map((notification: Notification) => (
      <NotificationCard key={notification.id} {...notification} />
    ))
  }

  if (!data) {
    return null
  }
  
  return (
    <div>
      <h2 className="notifications-list__title">Уведомления</h2>

      <section className="notifications-list__list">
        {renderNotifications()}
      </section>
    </div>
  );
};

export default NotificationsList;
