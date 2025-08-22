// src/pages/Properties/PropertyCreateEdit.jsx
import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import Navbar from '../../components/Layout/Navbar';
import Sidebar from '../../components/Layout/Sidebar';
import PropertyForm from '../../components/Forms/PropertyForm';
import propertyService from '../../services/propertyService';

const PropertyCreateEdit = () => {
  const { id } = useParams();
  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(!!id);

  useEffect(() => {
    if (id) fetchProperty();
  }, [id]);

  const fetchProperty = async () => {
    try {
      const response = await propertyService.getProperty(id);
      setProperty(response.data);
    } catch (error) {
      console.error('Error fetching property:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (formData) => {
    if (id) {
      return propertyService.updateProperty(id, formData);
    } else {
      return propertyService.createProperty(formData);
    }
  };

  return (
    <div className="bg-gradient-to-br from-gray-50 via-blue-50/30 to-indigo-50/40 dark:from-gray-900 dark:via-gray-900 dark:to-slate-900 min-h-screen flex transition-all duration-500">
      {/* Sidebar */}
      <Sidebar />

      {/* Main content */}
      <div className="flex-1 flex flex-col">
        {/* Navbar */}
        <Navbar />

        {/* Page content */}
        <main className="flex-1 p-4 md:p-6 lg:p-8 lg:ml-64 mt-16 md:mt-20">
          <div className="w-full max-w-4xl mx-auto">
            {/* Header Section */}
            <div className="mb-8 md:mb-12">
              {/* Breadcrumb */}
              <nav className="flex items-center space-x-2 text-sm text-gray-500 dark:text-gray-400 mb-4">
                <span>Properties</span>
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                </svg>
                <span className="text-gray-700 dark:text-gray-300">
                  {id ? 'Edit' : 'Create'}
                </span>
              </nav>

              {/* Title and Description */}
              <div className="flex items-center justify-between flex-wrap gap-4">
                <div>
                  <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-gray-900 via-blue-800 to-indigo-800 dark:from-gray-100 dark:via-blue-200 dark:to-indigo-200 bg-clip-text text-transparent mb-2">
                    {id ? 'Edit Property' : 'Create New Property'}
                  </h1>
                  <p className="text-gray-600 dark:text-gray-400 text-lg">
                    {id 
                      ? 'Update your property information and details'
                      : 'Add a new property to your portfolio'
                    }
                  </p>
                </div>

                {/* Status indicator for edit mode */}
                {id && (
                  <div className="flex items-center space-x-2 px-4 py-2 rounded-full bg-blue-100 dark:bg-blue-900/30 border border-blue-200 dark:border-blue-800">
                    <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
                    <span className="text-blue-700 dark:text-blue-300 text-sm font-medium">
                      Edit Mode
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* Content Section */}
            {loading ? (
              <div className="w-full bg-white dark:bg-gray-800/50 backdrop-blur-sm rounded-2xl shadow-xl border border-gray-100 dark:border-gray-700/50 p-6 md:p-8 lg:p-12">
                <div className="flex flex-col items-center justify-center space-y-6">
                  {/* Loading spinner */}
                  <div className="relative">
                    <div className="w-16 h-16 border-4 border-blue-200 dark:border-blue-800 border-t-blue-600 dark:border-t-blue-400 rounded-full animate-spin"></div>
                    <div className="absolute inset-0 w-16 h-16 border-4 border-transparent border-t-indigo-400 rounded-full animate-spin animation-delay-150"></div>
                  </div>
                  
                  {/* Loading text */}
                  <div className="text-center">
                    <h3 className="text-xl font-semibold text-gray-700 dark:text-gray-300 mb-2">
                      Loading Property Details
                    </h3>
                    <p className="text-gray-500 dark:text-gray-400">
                      Please wait while we fetch the property information...
                    </p>
                  </div>

                  {/* Loading skeleton */}
                  <div className="w-full max-w-md space-y-3 mt-8">
                    <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded animate-pulse"></div>
                    <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded animate-pulse w-3/4"></div>
                    <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded animate-pulse w-1/2"></div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="w-full bg-white dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl shadow-xl border border-gray-100 dark:border-gray-700/50 overflow-hidden transition-all duration-300 hover:shadow-2xl">
                {/* Form header */}
                <div className="bg-gradient-to-r from-blue-50 via-indigo-50 to-purple-50 dark:from-blue-900/20 dark:via-indigo-900/20 dark:to-purple-900/20 px-4 md:px-6 lg:px-8 py-6 border-b border-gray-100 dark:border-gray-700/50">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-blue-500 rounded-lg">
                      <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                      </svg>
                    </div>
                    <div>
                      <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200">
                        Property Information
                      </h2>
                      <p className="text-gray-600 dark:text-gray-400 text-sm">
                        Fill in the details below to {id ? 'update' : 'create'} your property
                      </p>
                    </div>
                  </div>
                </div>

                {/* Form content */}
                <div className="p-4 md:p-6 lg:p-8">
                  <PropertyForm property={property} onSubmit={handleSubmit} />
                </div>
              </div>
            )}

            {/* Help section */}
            <div className="mt-8 p-6 bg-blue-50 dark:bg-blue-900/20 rounded-xl border border-blue-100 dark:border-blue-800/50">
              <div className="flex items-start space-x-3">
                <div className="p-2 bg-blue-100 dark:bg-blue-900/50 rounded-lg">
                  <svg className="w-5 h-5 text-blue-600 dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-blue-800 dark:text-blue-200 mb-2">
                    Need Help?
                  </h3>
                  <p className="text-blue-700 dark:text-blue-300 text-sm leading-relaxed">
                    Make sure to fill in all required fields. Property images and detailed descriptions help attract more potential tenants or buyers.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default PropertyCreateEdit;