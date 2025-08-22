// src/components/Forms/LeadForm.jsx
import React, { useState, useEffect } from 'react';
import clientService from '../../services/clientService';
import agentService from '../../services/agentService';
import propertyService from '../../services/propertyService'; // 👈 add property service
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

const LeadForm = ({ lead, onSubmit }) => {
  const { loading: authLoading } = useAuth();
  const [formData, setFormData] = useState({
    budget: '',
    status: 'NEW',
    pipeline_stage: 'Lead',
    client: '',
    property: '',
    agent: '',
  });

  const [clients, setClients] = useState([]);
  const [agents, setAgents] = useState([]);
  const [properties, setProperties] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    if (!authLoading) {
      fetchClients();
      fetchAgents();
      fetchProperties();
    }
    if (lead) {
      setFormData({
        budget: lead.budget || '',
        status: lead.status,
        pipeline_stage: lead.pipeline_stage,
        client: lead.client || '',
        property: lead.property || '',
        agent: lead.agent || '',
      });
    }
  }, [lead, authLoading]);

  const fetchClients = async () => {
    try {
      const response = await clientService.getClients();
      setClients(response.data);
    } catch (error) {
      console.error('Error fetching clients:', error);
    }
  };

  const fetchAgents = async () => {
    try {
      const response = await agentService.getAgents();
      setAgents(response.data);
    } catch (error) {
      console.error('Error fetching agents:', error);
    }
  };

  const fetchProperties = async () => {
    try {
      const response = await propertyService.getProperties();
      setProperties(response.data);
    } catch (error) {
      console.error('Error fetching properties:', error);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      ...formData,
      budget: formData.budget ? parseFloat(formData.budget) : null,
      property: formData.property || null,
      agent: formData.agent || null,
    };

    try {
      await onSubmit(payload);
      navigate('/leads');
    } catch (error) {
      console.error('Submission failed:', error);
      if (error.response) {
        console.log('Backend says:', error.response.data);
      }
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {authLoading ? (
        <p className="text-gray-500 dark:text-gray-400">Loading form data...</p>
      ) : (
        <>
          {/* Client */}
          <div>
            <label htmlFor="client" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Client
            </label>
            <select
              name="client"
              id="client"
              value={formData.client}
              onChange={handleChange}
              required
              className="mt-1 block w-full border border-gray-300 dark:border-gray-600 rounded-md shadow-sm p-2 dark:bg-gray-700 dark:text-gray-200"
            >
              <option value="">Select a client</option>
              {clients.map((client) => (
                <option key={client.id} value={client.id}>
                  {client.first_name} {client.last_name}
                </option>
              ))}
            </select>
          </div>

          {/* Property */}
          <div>
            <label htmlFor="property" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Property
            </label>
            <select
              name="property"
              id="property"
              value={formData.property}
              onChange={handleChange}
              className="mt-1 block w-full border border-gray-300 dark:border-gray-600 rounded-md shadow-sm p-2 dark:bg-gray-700 dark:text-gray-200"
            >
              <option value="">Select a property</option>
              {properties.map((property) => (
                <option key={property.id} value={property.id}>
                  {property.title}
                </option>
              ))}
            </select>
          </div>

          {/* Budget */}
          <div>
            <label htmlFor="budget" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Budget
            </label>
            <input
              type="number"
              name="budget"
              id="budget"
              value={formData.budget}
              onChange={handleChange}
              className="mt-1 block w-full border border-gray-300 dark:border-gray-600 rounded-md shadow-sm p-2 dark:bg-gray-700 dark:text-gray-200"
            />
          </div>

          {/* Status */}
          <div>
            <label htmlFor="status" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Status
            </label>
            <select
              name="status"
              id="status"
              value={formData.status}
              onChange={handleChange}
              className="mt-1 block w-full border border-gray-300 dark:border-gray-600 rounded-md shadow-sm p-2 dark:bg-gray-700 dark:text-gray-200"
            >
              <option value="NEW">New</option>
              <option value="CONTACTED">Contacted</option>
              <option value="IN_PROGRESS">In Progress</option>
              <option value="CONVERTED">Converted</option>
              <option value="LOST">Lost</option>
            </select>
          </div>

          {/* Pipeline Stage */}
          <div>
            <label htmlFor="pipeline_stage" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Pipeline Stage
            </label>
            <input
              type="text"
              name="pipeline_stage"
              id="pipeline_stage"
              value={formData.pipeline_stage}
              onChange={handleChange}
              className="mt-1 block w-full border border-gray-300 dark:border-gray-600 rounded-md shadow-sm p-2 dark:bg-gray-700 dark:text-gray-200"
            />
          </div>

          {/* Agent */}
          <div>
            <label htmlFor="agent" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Assigned Agent
            </label>
            <select
              name="agent"
              id="agent"
              value={formData.agent}
              onChange={handleChange}
              className="mt-1 block w-full border border-gray-300 dark:border-gray-600 rounded-md shadow-sm p-2 dark:bg-gray-700 dark:text-gray-200"
            >
              <option value="">Select an agent</option>
              {agents.map((agent) => (
                <option key={agent.id} value={agent.id}>
                  {agent.username}
                </option>
              ))}
            </select>
          </div>

          {/* Buttons */}
          <div className="flex justify-end space-x-4">
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-200 rounded-md hover:bg-gray-300 dark:bg-gray-600 dark:text-gray-200 dark:hover:bg-gray-500"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 text-sm font-medium text-white bg-blue-500 rounded-md hover:bg-blue-600 dark:bg-blue-400 dark:hover:bg-blue-500"
            >
              {lead ? 'Update Lead' : 'Create Lead'}
            </button>
          </div>
        </>
      )}
    </form>
  );
};

export default LeadForm;
