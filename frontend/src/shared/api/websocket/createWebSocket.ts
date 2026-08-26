const getWebSocketUrl = () => {
  const protocol =
    window.location.protocol === 'https:'
      ? 'wss:'
      : 'ws:';

  return `${protocol}//${window.location.host}/ws/notifications/`;
};

const createWebSocket = () => {
  return new WebSocket(
    getWebSocketUrl(),
  );
}

export default createWebSocket