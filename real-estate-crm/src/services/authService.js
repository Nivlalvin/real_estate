// src/services/authService.js
import api from './api';

const login = (username, password) => {
  return api.post('/auth/token/', { username, password });
};

const getProfile = () => {
  return api.get('/auth/me/'); // Endpoint to fetch user profile, including role
};

export default {
  login,
  getProfile,
};