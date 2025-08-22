// src/components/Notifications/NotificationList.jsx
import React, { useState, useEffect } from 'react';
import notificationService from '../../services/notificationService';
import { BellIcon, EnvelopeOpenIcon } from '@heroicons/react/24/outline';

const NotificationList = () => {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchNotifications();
    // In a real app, you would use a polling mechanism or WebSockets for real-time updates
    const interval = setInterval(fetchNotifications, 60000); // Poll every minute
    return () => clearInterval(interval);
  }, []);

  const fetchNotifications = async () => {
    try {
      const response = await notificationService.getMyNotifications();
      setNotifications(response.data);
    } catch (error) {
      console.error('Error fetching notifications:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleMarkAsRead = async (id) => {
    try {
      await notificationService.markAsRead(id);
      fetchNotifications(); // Refresh list to show updated status
    } catch (error) {
      console.error('Error marking as read:', error);
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-4">
      <div className="flex items-center space-x-2 mb-4">
        <BellIcon className="h-6 w-6 text-gray-500 dark:text-gray-400" />
        <h2 className="text-xl font-semibold text-gray-700 dark:text-gray-300">
          Notifications
        </h2>
      </div>
      {loading ? (
        <p className="text-gray-500 dark:text-gray-400">Loading notifications...</p>
      ) : notifications.length === 0 ? (
        <p className="text-gray-500 dark:text-gray-400">No new notifications.</p>
      ) : (
        <ul className="space-y-3">
          {notifications.map((notification) => (
            <li
              key={notification.id}
              className={`p-3 rounded-md transition-colors duration-200 ${
                notification.is_read ? 'bg-gray-100 dark:bg-gray-700' : 'bg-blue-50 dark:bg-blue-900 ring-2 ring-blue-500 dark:ring-blue-400'
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <p className={`font-medium ${notification.is_read ? 'text-gray-600 dark:text-gray-300' : 'text-blue-700 dark:text-blue-200'}`}>
                    {notification.message}
                  </p>
                  <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">
                    {new Date(notification.created_at).toLocaleString()}
                  </p>
                </div>
                {!notification.is_read && (
                  <button
                    onClick={() => handleMarkAsRead(notification.id)}
                    className="p-1 rounded-full text-blue-500 hover:bg-blue-200 dark:text-blue-300 dark:hover:bg-blue-800 ml-4"
                    title="Mark as Read"
                  >
                    <EnvelopeOpenIcon className="h-5 w-5" />
                  </button>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default NotificationList;