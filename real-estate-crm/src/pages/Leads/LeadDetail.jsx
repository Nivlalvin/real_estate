// src/pages/Leads/LeadDetail.jsx
import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import Navbar from '../../components/Layout/Navbar';
import Sidebar from '../../components/Layout/Sidebar';
import leadService from '../../services/leadService';
import { useAuth } from '../../contexts/AuthContext';

const LeadDetail = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const [lead, setLead] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchLead();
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

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-xl text-gray-500">Loading...</p>
      </div>
    );
  }

  if (!lead) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-xl text-gray-500">Lead not found.</p>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 dark:bg-gray-900 min-h-screen flex">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Navbar />
        <main className="flex-1 p-6 mt-4">
          <div className="container mx-auto">
            <div className="flex justify-between items-center mb-6">
              <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-200">
                Lead for Client {lead.client}
              </h1>
              {user && (['Admin', 'Manager', 'Agent'].includes(user.role)) && (
                <Link
                  to={`/leads/edit/${lead.id}`}
                  className="px-4 py-2 text-sm font-medium text-white bg-blue-500 hover:bg-blue-600 rounded-md dark:bg-blue-400 dark:hover:bg-blue-500"
                >
                  Edit Lead
                </Link>
              )}
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-gray-600 dark:text-gray-400">
                <p><strong>Status:</strong> {lead.status}</p>
                <p><strong>Pipeline Stage:</strong> {lead.pipeline_stage}</p>
                <p><strong>Budget:</strong> ${parseFloat(lead.budget).toLocaleString()}</p>
                <p><strong>Assigned Agent:</strong> {lead.agent || 'Not Assigned'}</p>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default LeadDetail;
