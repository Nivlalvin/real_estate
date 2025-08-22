// src/services/documentService.js
import api from './api';

// Fetch documents, optionally filtered by property ID
const getDocuments = (params = {}) => {
  return api.get('/documents/', { params });
};

// Upload a document (FormData is handled automatically by Axios)
const uploadDocument = (formData) => {
  return api.post('/documents/', formData);
};

// Delete a document by ID
const deleteDocument = (id) => {
  return api.delete(`/documents/${id}/`);
};

export default {
  getDocuments,
  uploadDocument,
  deleteDocument,
};
