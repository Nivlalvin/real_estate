// src/components/Charts/SalesCharts.jsx
import React from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  PointElement,
  LineElement,
} from 'chart.js';
import { Bar, Line, Doughnut } from 'react-chartjs-2';

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  PointElement,
  LineElement,
);

const SalesCharts = ({ monthlySalesData, leadStatusData }) => {
  const monthlySalesOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
      },
      title: {
        display: true,
        text: 'Monthly Sales Volume',
      },
    },
  };

  const monthlySalesChartData = {
    labels: monthlySalesData.labels,
    datasets: [
      {
        label: 'Sales ($)',
        data: monthlySalesData.data,
        backgroundColor: 'rgba(53, 162, 235, 0.5)',
      },
    ],
  };

  const leadStatusOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'right',
      },
      title: {
        display: true,
        text: 'Lead Pipeline Status',
      },
    },
  };

  const leadStatusChartData = {
    labels: leadStatusData.labels,
    datasets: [
      {
        label: 'Leads',
        data: leadStatusData.data,
        backgroundColor: [
          'rgba(255, 99, 132, 0.6)',
          'rgba(54, 162, 235, 0.6)',
          'rgba(255, 206, 86, 0.6)',
          'rgba(75, 192, 192, 0.6)',
          'rgba(153, 102, 255, 0.6)',
        ],
        borderColor: [
          'rgba(255, 99, 132, 1)',
          'rgba(54, 162, 235, 1)',
          'rgba(255, 206, 86, 1)',
          'rgba(75, 192, 192, 1)',
          'rgba(153, 102, 255, 1)',
        ],
        borderWidth: 1,
      },
    ],
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
        <Bar options={monthlySalesOptions} data={monthlySalesChartData} />
      </div>
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 flex flex-col items-center justify-center">
        <Doughnut options={leadStatusOptions} data={leadStatusChartData} />
      </div>
    </div>
  );
};

export default SalesCharts;