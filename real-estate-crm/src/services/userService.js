// src/services/userService.js
import api from './api';

const getMyProfile = () => {
  return api.get('/auth/profile/');
};

const updateMyProfile = (data) => {
  return api.put('/auth/profile/', data);
};

const changePassword = (data) => {
  return api.post('/auth/change-password/', data);
};

export default {
  getMyProfile,
  updateMyProfile,
  changePassword,
};