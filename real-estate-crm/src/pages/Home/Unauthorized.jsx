// src/pages/Home/Unauthorized.jsx
import React from 'react';
import { Link } from 'react-router-dom';

const Unauthorized = () => (
  <div className="flex flex-col items-center justify-center min-h-screen">
    <h1 className="text-3xl font-bold mb-4">Unauthorized</h1>
    <p className="text-gray-600 mb-6">You do not have permission to access this page.</p>
    <Link to="/" className="text-blue-500 hover:underline">Go back home</Link>
  </div>
);

export default Unauthorized;
