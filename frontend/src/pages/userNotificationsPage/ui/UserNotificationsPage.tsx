import { useEffect } from 'react';

import Container from '@/shared/ui/container';
import NotificationsList from '@/widgets/notificationsList';

import './styles.scss'

const UserNotificationsPage = () => {
  const getWebSocketUrl = () => {
    const protocol =
      window.location.protocol === 'https:'
        ? 'wss:'
        : 'ws:';
  
    return `${protocol}//${window.location.host}/ws/notifications/`;
  };
  
  useEffect(() => {
     const socket = new WebSocket(
       getWebSocketUrl(),
     );
 
     socket.onopen = () => {
       console.log('[WS] Connected');
       
       socket.send(
         JSON.stringify({
           type: 'AUTH',
           userId: '123',
         }),
       );
     };
     
     socket.onmessage = (event) => {
       console.log('[WS] Message:', event.data);
     };
 
     socket.onclose = () => {
       console.log('[WS] Disconnected');
     };
 
     socket.onerror = (error) => {
       console.error('[WS] Error:', error);
     };
 
     return () => {
       socket.close();
     };
   }, []);
  
  return (
    <main className="user-notifications-page">
      <Container>
        <NotificationsList />
      </Container>
    </main>
  );
}

export default UserNotificationsPage