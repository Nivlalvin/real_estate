// src/services/clientService.js
import api from './api';

const getClients = () => {
  return api.get('/clients/');
};

const getClient = (id) => {
  return api.get(`/clients/${id}/`);
};

const createClient = (data) => {
  return api.post('/clients/', data);
};

const updateClient = (id, data) => {
  return api.put(`/clients/${id}/`, data);
};

const deleteClient = (id) => {
  return api.delete(`/clients/${id}/`);
};

export default {
  getClients,
  getClient,
  createClient,
  updateClient,
  deleteClient,
};