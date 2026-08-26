import { useEffect } from 'react';

import { queryClient } from '@/app/queryClient';
import tokenStorage from '@/shared/lib/tokenStorage';
import Container from '@/shared/ui/container';
import NotificationsList from '@/widgets/notificationsList';

import './styles.scss'

const UserNotificationsPage = () => {
  const token = tokenStorage.get()
  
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
       socket.send(
         JSON.stringify({
           type: 'AUTH',
           token,
         }),
       );
     };
     
     socket.onmessage = (event) => {
       const notification = JSON.parse(event.data);
     
       queryClient.setQueryData(
         ['my-notifications'],
         (oldData: any) => {
           return {
             pageParams: oldData.pageParams,
             pages: [
               notification,
               ...oldData.pages
             ]
           }
         },
       );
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