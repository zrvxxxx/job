const getWebSocketUrl = () => {
  if (import.meta.env.PROD) {
    const url = process.env['NOTIFICATIONS'] ?? ''
    
    return `${url}/ws/notifications`
  }

  const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
  return `${protocol}//${window.location.host}/ws/notifications/`;
};

const createWebSocket = () => {
  return new WebSocket(getWebSocketUrl());
};

export default createWebSocket;
