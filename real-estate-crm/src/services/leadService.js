// src/services/leadService.js
import api from './api';

const getLeads = () => {
  return api.get('/leads/');
};

const getLead = (id) => {
  return api.get(`/leads/${id}/`);
};

const createLead = (data) => {
  return api.post('/leads/', data);
};

const updateLead = (id, data) => {
  return api.put(`/leads/${id}/`, data);
};

const deleteLead = (id) => {
  return api.delete(`/leads/${id}/`);
};

export default {
  getLeads,
  getLead,
  createLead,
  updateLead,
  deleteLead,
};