import { useEffect } from 'react';

import { queryClient } from '@/app/queryClient';
import createWebSocket from '@/shared/api/websocket/createWebSocket';
import tokenStorage from '@/shared/lib/tokenStorage';
import Container from '@/shared/ui/container';
import NotificationsList from '@/widgets/notificationsList';

import './styles.scss'

const UserNotificationsPage = () => {
  useEffect(() => {
    const token = tokenStorage.get()
    
    const socket = createWebSocket()
 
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
               [
                 notification,
                 ...oldData.pages[0]
               ],
               ...oldData.pages.slice(1)
             ]
           }
         },
       );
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