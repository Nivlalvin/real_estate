// src/pages/Clients/ClientList.jsx
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../../components/Layout/Navbar';
import Sidebar from '../../components/Layout/Sidebar';
import ClientTable from '../../components/Tables/ClientTable';
import clientService from '../../services/clientService';
import { useAuth } from '../../contexts/AuthContext';

const ClientList = () => {
  const { loading: authLoading } = useAuth();
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!authLoading) {
      fetchClients();
    }
  }, [authLoading]);

  const fetchClients = async () => {
    try {
      setError(null);
      const response = await clientService.getClients();
      setClients(response.data);
    } catch (err) {
      console.error('Error fetching clients:', err);
      setError("Failed to fetch clients. Please check your network connection.");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this client?')) {
      try {
        await clientService.deleteClient(id);
        fetchClients();
      } catch (err) {
        console.error('Error deleting client:', err);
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
                Clients
              </h1>
              <Link
                to="/clients/create"
                className="px-4 py-2 text-sm font-medium text-white bg-blue-500 hover:bg-blue-600 rounded-md dark:bg-blue-400 dark:hover:bg-blue-500"
              >
                Add New Client
              </Link>
            </div>

            {loading || authLoading ? (
              <p className="text-gray-500 dark:text-gray-400">Loading clients...</p>
            ) : error ? (
              <p className="text-red-500 dark:text-red-400">Error: {error}</p>
            ) : clients.length === 0 ? (
              <p className="text-gray-500 dark:text-gray-400">No clients found.</p>
            ) : (
              <ClientTable
                clients={clients}
                onDelete={handleDelete}
                renderRow={(client) => (
                  <tr key={client.id} className="border-b hover:bg-gray-100 dark:hover:bg-gray-800">
                    <td className="px-4 py-2">{client.name}</td>
                    <td className="px-4 py-2">{client.email}</td>
                    <td className="px-4 py-2">{client.phone}</td>
                    <td className="px-4 py-2">
                      <Link
                        to={`/clients/${client.id}`}
                        className="text-blue-500 hover:underline mr-3"
                      >
                        Details
                      </Link>
                      <Link
                        to={`/clients/edit/${client.id}`}
                        className="text-green-500 hover:underline mr-3"
                      >
                        Edit
                      </Link>
                      <button
                        onClick={() => handleDelete(client.id)}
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

export default ClientList;
