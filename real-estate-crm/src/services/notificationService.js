// src/services/notificationService.js
import api from './api';

const getMyNotifications = () => {
  return api.get('/notifications/');
};

const markAsRead = (id) => {
  return api.put(`/notifications/${id}/mark_as_read/`);
};

export default {
  getMyNotifications,
  markAsRead,
};