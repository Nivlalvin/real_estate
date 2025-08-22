// src/services/propertyService.js
import api from './api';

const getProperties = () => {
  return api.get('/properties/');
};

const getProperty = (id) => {
  return api.get(`/properties/${id}/`);
};

const createProperty = (data) => {
  return api.post('/properties/', data, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
};

const updateProperty = (id, data) => {
  return api.put(`/properties/${id}/`, data, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
};

const deleteProperty = (id) => {
  return api.delete(`/properties/${id}/`);
};

export default {
  getProperties,
  getProperty,
  createProperty,
  updateProperty,
  deleteProperty,
};