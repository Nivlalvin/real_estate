// src/pages/Dashboard/AgentDashboard.jsx
import React from 'react';
import Navbar from '../../components/Layout/Navbar';
import Sidebar from '../../components/Layout/Sidebar';

const AgentDashboard = () => {
  return (
    <div className="bg-gray-50 dark:bg-gray-900 min-h-screen">
      <Navbar />
      <Sidebar />
      <div className="pt-20 pl-64 p-4 transition-colors duration-300">
        <div className="container mx-auto">
          <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-200 mb-6">
            Agent Dashboard
          </h1>
          <p className="text-gray-700 dark:text-gray-300">
            Overview of your assigned leads and properties.
          </p>
        </div>
      </div>
    </div>
  );
};

export default AgentDashboard;