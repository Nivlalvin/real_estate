// src/pages/Dashboard/ManagerDashboard.jsx
import React from 'react';
import Navbar from '../../components/Layout/Navbar';
import Sidebar from '../../components/Layout/Sidebar';
import { useAuth } from '../../contexts/AuthContext';
import NotificationList from '../../components/Notifications/NotificationList'; // Import the new component

const ManagerDashboard = () => {
  const { user } = useAuth();
  return (
    <div className="bg-gray-50 dark:bg-gray-900 min-h-screen">
      <Navbar />
      <Sidebar />
      <div className="pt-20 pl-64 p-4 transition-colors duration-300">
        <div className="container mx-auto">
          <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-200 mb-6">
            Welcome, {user.username}!
          </h1>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-2">
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
                <h2 className="text-xl font-semibold text-gray-700 dark:text-gray-300 mb-4">
                  Manager Overview
                </h2>
                <p className="text-gray-500 dark:text-gray-400">
                  This section will contain key metrics, charts, and summaries relevant to a Manager.
                </p>
                {/* Placeholder for future content like charts or quick-access links */}
              </div>
            </div>
            <div>
              <NotificationList /> {/* Add the notification list here */}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ManagerDashboard;