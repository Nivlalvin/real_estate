// src/pages/Analytics/Analytics.jsx
import React, { useState, useEffect } from 'react';
import Navbar from '../../components/Layout/Navbar';
import Sidebar from '../../components/Layout/Sidebar';
import SalesCharts from '../../components/Charts/SalesCharts';
import analyticsService from '../../services/analyticsService';

const AnalyticsPage = () => {
  const [monthlySales, setMonthlySales] = useState({ labels: [], data: [] });
  const [leadStatus, setLeadStatus] = useState({ labels: [], data: [] });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAnalyticsData();
  }, []);

  const fetchAnalyticsData = async () => {
    try {
      const salesResponse = await analyticsService.getMonthlySales();
      setMonthlySales(salesResponse.data);
      
      const statusResponse = await analyticsService.getLeadStatus();
      setLeadStatus(statusResponse.data);
    } catch (error) {
      console.error('Error fetching analytics data:', error);
    } finally {
      setLoading(false);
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
            <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-200 mb-6">
              Analytics & Reports
            </h1>

            {loading ? (
              <p className="text-gray-500 dark:text-gray-400">Loading analytics...</p>
            ) : (
              <SalesCharts monthlySalesData={monthlySales} leadStatusData={leadStatus} />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsPage;
