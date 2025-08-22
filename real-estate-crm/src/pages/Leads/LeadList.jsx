// src/pages/Leads/LeadList.jsx
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../../components/Layout/Navbar';
import Sidebar from '../../components/Layout/Sidebar';
import LeadTable from '../../components/Tables/LeadTable';
import leadService from '../../services/leadService';
import { useAuth } from '../../contexts/AuthContext';

const LeadList = () => {
  const { loading: authLoading } = useAuth();
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!authLoading) {
      fetchLeads();
    }
  }, [authLoading]);

  const fetchLeads = async () => {
    try {
      setError(null);
      const response = await leadService.getLeads();
      setLeads(response.data);
    } catch (err) {
      console.error('Error fetching leads:', err);
      setError("Failed to fetch leads. Please check your network connection.");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this lead?')) {
      try {
        await leadService.deleteLead(id);
        fetchLeads();
      } catch (err) {
        console.error('Error deleting lead:', err);
      }
    }
  };

  return (
    <div className="bg-gray-50 dark:bg-gray-900 min-h-screen flex">
      {/* Sidebar */}
      <Sidebar />

      {/* Main content */}
      <div className="flex-1 flex flex-col">
        {/* Navbar */}
        <Navbar />

        {/* Page content */}
        <div className="p-6 flex-1 overflow-auto">
          <div className="container mx-auto">
            <div className="flex justify-between items-center mb-6">
              <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-200">
                Leads
              </h1>
              <Link
                to="/leads/create"
                className="px-4 py-2 text-sm font-medium text-white bg-blue-500 hover:bg-blue-600 rounded-md dark:bg-blue-400 dark:hover:bg-blue-500"
              >
                Add New Lead
              </Link>
            </div>

            {loading || authLoading ? (
              <p className="text-gray-500 dark:text-gray-400">Loading leads...</p>
            ) : error ? (
              <p className="text-red-500 dark:text-red-400">Error: {error}</p>
            ) : leads.length === 0 ? (
              <p className="text-gray-500 dark:text-gray-400">No leads found.</p>
            ) : (
              <LeadTable
                leads={leads}
                onDelete={handleDelete}
                renderRow={(lead) => (
                  <tr key={lead.id} className="border-b hover:bg-gray-100 dark:hover:bg-gray-800">
                    <td className="px-4 py-2">{lead.name}</td>
                    <td className="px-4 py-2">{lead.email}</td>
                    <td className="px-4 py-2">{lead.phone}</td>
                    <td className="px-4 py-2">
                      <Link
                        to={`/leads/${lead.id}`}
                        className="text-blue-500 hover:underline mr-3"
                      >
                        Details
                      </Link>
                      <Link
                        to={`/leads/edit/${lead.id}`}
                        className="text-green-500 hover:underline mr-3"
                      >
                        Edit
                      </Link>
                      <button
                        onClick={() => handleDelete(lead.id)}
                        className="text-red-500 hover:underline"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                )}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LeadList;
