// src/pages/Leads/LeadCreateEdit.jsx
import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import Navbar from '../../components/Layout/Navbar';
import Sidebar from '../../components/Layout/Sidebar';
import LeadForm from '../../components/Forms/LeadForm';
import leadService from '../../services/leadService';

const LeadCreateEdit = () => {
  const { id } = useParams();
  const [lead, setLead] = useState(null);
  const [loading, setLoading] = useState(id ? true : false);

  useEffect(() => {
    if (id) fetchLead();
  }, [id]);

  const fetchLead = async () => {
    try {
      const response = await leadService.getLead(id);
      setLead(response.data);
    } catch (error) {
      console.error('Error fetching lead:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (formData) => {
    if (id) return leadService.updateLead(id, formData);
    else return leadService.createLead(formData);
  };

  return (
    <div className="bg-gray-50 dark:bg-gray-900 min-h-screen flex">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Navbar />
        <main className="flex-1 p-6 mt-4">
          <div className="container mx-auto max-w-2xl">
            <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-200 mb-6">
              {id ? 'Edit Lead' : 'Create New Lead'}
            </h1>
            {loading ? (
              <p className="text-gray-500 dark:text-gray-400">Loading...</p>
            ) : (
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
                <LeadForm lead={lead} onSubmit={handleSubmit} />
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default LeadCreateEdit;
