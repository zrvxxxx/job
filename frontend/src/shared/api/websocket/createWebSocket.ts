const getWebSocketUrl = () => {
  if (import.meta.env.PROD) {
    return process.env['NOTIFICATIONS'] ?? '';
  }

  const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
  return `${protocol}//${window.location.host}/ws/notifications/`;
};

const createWebSocket = () => {
  return new WebSocket(getWebSocketUrl());
};

export default createWebSocket;
