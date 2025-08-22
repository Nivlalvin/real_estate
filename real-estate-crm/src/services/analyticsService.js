// src/services/analyticsService.js

// Mock data to simulate API responses
const mockMonthlySales = {
  labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug'],
  data: [150000, 180000, 220000, 200000, 250000, 280000, 260000, 300000],
};

const mockLeadStatus = {
  labels: ['New', 'Contacted', 'Qualified', 'Proposal Sent', 'Nurturing'],
  data: [100, 75, 50, 25, 30],
};

const mockAgentPerformance = [
  { agent: 'John Doe', dealsClosed: 15, revenue: 1200000 },
  { agent: 'Jane Smith', dealsClosed: 12, revenue: 950000 },
  { agent: 'Michael Brown', dealsClosed: 8, revenue: 600000 },
];

const getMonthlySales = async () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ data: mockMonthlySales });
    }, 500); // Simulate a network delay
  });
};

const getLeadStatus = async () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ data: mockLeadStatus });
    }, 500);
  });
};

const getAgentPerformance = async () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ data: mockAgentPerformance });
    }, 500);
  });
};

export default {
  getMonthlySales,
  getLeadStatus,
  getAgentPerformance,
};