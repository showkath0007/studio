
'use client';

export function showNotification(title: string, body: string) {
  if (!('Notification' in window)) {
    console.error('This browser does not support desktop notification');
    return;
  }

  const fireNotification = () => {
    new Notification(title, { body });
  };

  if (Notification.permission === 'granted') {
    fireNotification();
  } else if (Notification.permission !== 'denied') {
    Notification.requestPermission().then(permission => {
      if (permission === 'granted') {
        fireNotification();
      }
    });
  }
}
