const getWebSocketUrl = () => {
  if (import.meta.env.PROD) {
    const renderUrl = import.meta.env.VITE_NOTIFICATIONS_URL;
    
    if (renderUrl) {
      return renderUrl.replace(/^http/, 'ws') + '/ws/notifications/';
    }
  }

  const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
  return `${protocol}//${window.location.host}/ws/notifications/`;
};


const createWebSocket = () => {
  return new WebSocket(getWebSocketUrl());
};

export default createWebSocket;
