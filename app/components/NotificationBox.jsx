import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { IconX, IconCheck, IconInfoCircle } from '@tabler/icons-react';

/**
 * NotificationBox component displays a dropdown of notifications
 * @param {Object} props - Component props
 * @param {boolean} props.isOpen - Whether the notification box is open
 * @param {Function} props.onClose - Function to call when closing the notification box
 * @param {Array} props.notifications - Array of notification objects
 * @param {string} props.position - Position of the notification box (default: 'right')
 */
const NotificationBox = ({ isOpen, onClose, notifications = [], position = 'right' }) => {
  const notificationRef = useRef(null);
  const [unreadCount, setUnreadCount] = useState(0);

  // Calculate unread notifications count
  useEffect(() => {
    if (notifications) {
      const count = notifications.filter(notification => !notification.read).length;
      setUnreadCount(count);
    }
  }, [notifications]);

  // Handle click outside to close the notification box
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        notificationRef.current &&
        !notificationRef.current.contains(event.target) &&
        !event.target.closest('.notification-bell')
      ) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen, onClose]);

  // Mark all notifications as read
  const markAllAsRead = () => {
    // In a real app, you would call an API to update the read status
    console.log('Marking all notifications as read');
    setUnreadCount(0);
  };

  // Get notification icon based on type
  const getNotificationIcon = (type) => {
    switch (type) {
      case 'success':
        return <div className="!min-w-10 !h-10 rounded-full bg-green-500/20 flex items-center justify-center">
          <IconCheck className="text-green-500" size={20} />
        </div>;
      case 'error':
        return <div className="!min-w-10 !h-10 rounded-full bg-red-500/20 flex items-center justify-center">
          <IconX className="text-red-500" size={20} />
        </div>;
      case 'info':
      default:
        return <div className="!min-w-10 !h-10 rounded-full bg-blue-500/20 flex items-center justify-center">
          <IconInfoCircle className="text-blue-500" size={20} />
        </div>;
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          ref={notificationRef}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 10 }}
          transition={{ duration: 0.2 }}
          className={`notification-box absolute top-12 ${position === 'right' ? 'right-0' : 'left-0'} w-[400px] max-h-[500px] bg-white rounded-lg shadow-lg z-50 overflow-hidden`}
          style={{
            backgroundColor: '#fff',
            border: '1px solid rgba(0, 0, 0, 0.1)'
          }}
        >
          {/* Header */}
          <div className="flex justify-between items-center p-4 border-b border-gray-200">
            <h3 className="text-gray-800 font-medium">Notifications</h3>
            <div className="flex items-center gap-2">
              {unreadCount > 0 && (
                <button
                  onClick={markAllAsRead}
                  className="text-xs text-blue-500 hover:underline"
                >
                  Mark all as read
                </button>
              )}
              <button
                onClick={onClose}
                className="text-gray-500 hover:text-gray-700"
              >
                <IconX size={18} />
              </button>
            </div>
          </div>

          {/* Notification list */}
          <div className={`overflow-y-auto ${notifications.length > 3 ? 'max-h-[300px]' : ''}`} data-lenis-prevent>
            {notifications.length === 0 ? (
              <div className="p-6 text-center text-gray-500">
                No notifications yet
              </div>
            ) : (
              notifications.map((notification, index) => (
                <div
                  key={notification.id || index}
                  className={`p-4 border-b border-gray-100 flex gap-3 ${!notification.read ? 'bg-gray-50' : ''}`}
                >
                  {getNotificationIcon(notification.type)}
                  <div>
                    <h4 className="text-gray-800 font-medium">{notification.title}</h4>
                    <p className="text-gray-600 text-sm mt-1">{notification.message}</p>
                    {notification.time && (
                      <p className="text-gray-400 text-xs mt-2">{notification.time}</p>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default NotificationBox;
