// src/pages/Clients/ClientCreateEdit.jsx
import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import Navbar from '../../components/Layout/Navbar';
import Sidebar from '../../components/Layout/Sidebar';
import ClientForm from '../../components/Forms/ClientForm';
import clientService from '../../services/clientService';

const ClientCreateEdit = () => {
  const { id } = useParams();
  const [client, setClient] = useState(null);
  const [loading, setLoading] = useState(id ? true : false);

  useEffect(() => {
    if (id) fetchClient();
  }, [id]);

  const fetchClient = async () => {
    try {
      const response = await clientService.getClient(id);
      setClient(response.data);
    } catch (error) {
      console.error('Error fetching client:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (formData) => {
    if (id) return clientService.updateClient(id, formData);
    else return clientService.createClient(formData);
  };

  return (
    <div className="bg-gray-50 dark:bg-gray-900 min-h-screen flex">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Navbar />
        <main className="flex-1 p-6 mt-4">
          <div className="container mx-auto max-w-2xl">
            <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-200 mb-6">
              {id ? 'Edit Client' : 'Create New Client'}
            </h1>
            {loading ? (
              <p className="text-gray-500 dark:text-gray-400">Loading...</p>
            ) : (
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
                <ClientForm client={client} onSubmit={handleSubmit} />
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default ClientCreateEdit;
