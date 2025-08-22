// src/services/agentService.js
import api from './api';

const getAgents = () => {
  return api.get('/agents/');
};

const getAgent = (id) => {
  return api.get(`/agents/${id}/`);
};

const createAgent = (data) => {
  return api.post('/agents/', data);
};

const updateAgent = (id, data) => {
  return api.put(`/agents/${id}/`, data);
};

const deleteAgent = (id) => {
  return api.delete(`/agents/${id}/`);
};

export default {
  getAgents,
  getAgent,
  createAgent,
  updateAgent,
  deleteAgent,
};