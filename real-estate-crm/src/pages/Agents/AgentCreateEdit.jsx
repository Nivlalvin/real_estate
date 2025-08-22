// src/pages/Agents/AgentCreateEdit.jsx
import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import Navbar from '../../components/Layout/Navbar';
import Sidebar from '../../components/Layout/Sidebar';
import AgentForm from '../../components/Forms/AgentForm';
import agentService from '../../services/agentService';

const AgentCreateEdit = () => {
  const { id } = useParams();
  const [agent, setAgent] = useState(null);
  const [loading, setLoading] = useState(!!id);

  useEffect(() => {
    if (id) fetchAgent();
  }, [id]);

  const fetchAgent = async () => {
    try {
      const response = await agentService.getAgent(id);
      setAgent(response.data);
    } catch (error) {
      console.error('Error fetching agent:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (formData) => {
    if (id) {
      return agentService.updateAgent(id, formData);
    } else {
      return agentService.createAgent(formData);
    }
  };

  return (
    <div className="bg-gradient-to-br from-slate-50 via-blue-50/50 to-indigo-50 dark:from-gray-900 dark:via-slate-900 dark:to-gray-900 min-h-screen flex">
      {/* Sidebar */}
      <Sidebar />

      {/* Main content */}
      <div className="flex-1 flex flex-col">
        {/* Navbar */}
        <Navbar />

        {/* Page content */}
        <main className="flex-1 p-4 md:p-8 md:ml-50 mt-20">
          <div className="container mx-auto max-w-4xl">
            {/* Header Section */}
            <div className="mb-8">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-3 h-8 bg-gradient-to-b from-blue-500 to-indigo-600 rounded-full"></div>
                <h1 className="text-4xl font-bold bg-gradient-to-r from-gray-900 via-blue-900 to-indigo-900 dark:from-gray-100 dark:via-blue-100 dark:to-indigo-100 bg-clip-text text-transparent">
                  {id ? 'Edit Agent' : 'Create New Agent'}
                </h1>
              </div>
              <p className="text-gray-600 dark:text-gray-400 text-lg ml-6">
                {id ? 'Update agent information and settings' : 'Add a new agent to your team'}
              </p>
            </div>

            {loading ? (
              <div className="flex flex-col items-center justify-center py-20">
                <div className="relative">
                  <div className="w-16 h-16 border-4 border-blue-200 dark:border-blue-800 rounded-full animate-spin"></div>
                  <div className="w-16 h-16 border-4 border-transparent border-t-blue-500 rounded-full animate-spin absolute top-0"></div>
                </div>
                <p className="text-gray-500 dark:text-gray-400 mt-4 text-lg">Loading agent data...</p>
              </div>
            ) : (
              <div className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm rounded-2xl shadow-xl border border-white/20 dark:border-gray-700/50 overflow-hidden">
                <div className="p-8">
                  <AgentForm agent={agent} onSubmit={handleSubmit} />
                </div>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default AgentCreateEdit;