import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';

export const useNotifications = () => {
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);

  useEffect(() => {
    // Simular carga de notificaciones
    const mockNotifications = [
      { id: 1, type: 'alerta', message: '🔴 Alerta: Araña roja en Fresa', read: false, date: '2026-07-28' },
      { id: 2, type: 'info', message: '🟡 Deficiencia de fósforo en Jitomate', read: false, date: '2026-07-27' },
      { id: 3, type: 'success', message: '✅ Aplicación realizada en Pepino', read: true, date: '2026-07-26' },
    ];
    setNotifications(mockNotifications);
    setUnreadCount(mockNotifications.filter(n => !n.read).length);
  }, []);

  const markAsRead = (id) => {
    setNotifications(
      notifications.map(n =>
        n.id === id ? { ...n, read: true } : n
      )
    );
    setUnreadCount(prev => Math.max(0, prev - 1));
  };

  const markAllAsRead = () => {
    setNotifications(
      notifications.map(n => ({ ...n, read: true }))
    );
    setUnreadCount(0);
    toast.success('Todas las notificaciones marcadas como leídas');
  };

  const addNotification = (notification) => {
    setNotifications([notification, ...notifications]);
    setUnreadCount(prev => prev + 1);
    // Mostrar toast
    if (notification.type === 'alerta') {
      toast.error(notification.message);
    } else if (notification.type === 'success') {
      toast.success(notification.message);
    } else {
      toast(notification.message);
    }
  };

  return {
    notifications,
    unreadCount,
    markAsRead,
    markAllAsRead,
    addNotification,
  };
};

export default useNotifications;