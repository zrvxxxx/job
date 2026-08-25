import Container from '@/shared/ui/container';
import NotificationsList from '@/widgets/notificationsList';

import './styles.scss'

const UserNotificationsPage = () => {
  return (
    <main className="user-notifications-page">
      <Container>
        <NotificationsList />
      </Container>
    </main>
  );
}

export default UserNotificationsPage