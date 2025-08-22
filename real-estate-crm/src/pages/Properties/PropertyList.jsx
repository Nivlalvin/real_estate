import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../../components/Layout/Navbar';
import Sidebar from '../../components/Layout/Sidebar';
import PropertyTable from '../../components/Tables/PropertyTable';
import propertyService from '../../services/propertyService';
import { useAuth } from '../../contexts/AuthContext';
import { 
  PlusIcon, 
  BuildingOfficeIcon, 
  ExclamationTriangleIcon,
  MagnifyingGlassIcon,
  FunnelIcon,
  EyeIcon,
  PencilIcon,
  TrashIcon,
  HomeIcon
} from '@heroicons/react/24/outline';

const Skeleton = ({ className }) => (
  <div className={`bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 dark:from-gray-700 dark:via-gray-600 dark:to-gray-700 animate-pulse bg-[length:200%_100%] animate-shimmer ${className}`} />
);

const PropertyList = () => {
  const { loading: authLoading } = useAuth();
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('title');
  const [filterBy, setFilterBy] = useState('all');

  useEffect(() => {
    if (!authLoading) {
      fetchProperties();
    }
  }, [authLoading]);

  const fetchProperties = async () => {
    try {
      setError(null);
      const response = await propertyService.getProperties();
      setProperties(response.data);
    } catch (err) {
      console.error('Error fetching properties:', err);
      setError("Failed to fetch properties. Please check your network connection.");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this property?')) {
      try {
        await propertyService.deleteProperty(id);
        fetchProperties();
      } catch (err) {
        console.error('Error deleting property:', err);
      }
    }
  };

  // Filter and sort properties
  const filteredAndSortedProperties = properties
    .filter(property => {
      const matchesSearch = property.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           property.city.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesSearch;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'title':
          return a.title.localeCompare(b.title);
        case 'city':
          return a.city.localeCompare(b.city);
        case 'price':
          return parseFloat(a.price) - parseFloat(b.price);
        case 'price-desc':
          return parseFloat(b.price) - parseFloat(a.price);
        default:
          return 0;
      }
    });

  const StatCard = ({ title, value, icon: Icon, color }) => (
    <div className="bg-white dark:bg-gray-800/60 backdrop-blur-sm rounded-xl p-4 md:p-6 shadow-lg border border-gray-100 dark:border-gray-700/50 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-600 dark:text-gray-400">{title}</p>
          <p className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-gray-100 mt-2">{value}</p>
        </div>
        <div className={`p-2 md:p-3 rounded-xl ${color}`}>
          <Icon className="w-5 h-5 md:w-6 md:h-6 text-white" />
        </div>
      </div>
    </div>
  );

  if (loading || authLoading) {
    return (
      <div className="bg-gradient-to-br from-gray-50 via-blue-50/30 to-indigo-50/40 dark:from-gray-900 dark:via-gray-900 dark:to-slate-900 min-h-screen flex transition-all duration-500">
        <Sidebar />
        <div className="flex-1 flex flex-col">
          <Navbar />
          <main className="flex-1 p-4 md:p-8 md:ml-64 mt-16 md:mt-20">
            <div className="container mx-auto max-w-5xl space-y-8">
              {/* Header Skeleton */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <Skeleton className="w-48 h-10 rounded-lg mb-2" />
                  <Skeleton className="w-80 h-6 rounded-md" />
                </div>
                <Skeleton className="w-40 h-12 rounded-xl" />
              </div>

              {/* Stats Skeleton */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[1, 2, 3].map((i) => (
                  <Skeleton key={i} className="h-32 rounded-xl" />
                ))}
              </div>

              {/* Table Skeleton */}
              <div className="bg-white dark:bg-gray-800 rounded-2xl p-8">
                <Skeleton className="w-full h-12 rounded-lg mb-4" />
                <div className="space-y-4">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Skeleton key={i} className="w-full h-16 rounded-lg" />
                  ))}
                </div>
              </div>
            </div>
          </main>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-br from-gray-50 via-blue-50/30 to-indigo-50/40 dark:from-gray-900 dark:via-gray-900 dark:to-slate-900 min-h-screen flex transition-all duration-500">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Navbar />
        <main className="flex-1 p-3 md:p-4 lg:p-6 lg:ml-64 mt-16 md:mt-20">
          <div className="w-full max-w-3xl mx-auto space-y-6 lg:space-y-8">
            
            {/* Header Section */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div>
                <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-gray-900 via-blue-800 to-indigo-800 dark:from-gray-100 dark:via-blue-200 dark:to-indigo-200 bg-clip-text text-transparent mb-2">
                  Properties
                </h1>
                <p className="text-gray-600 dark:text-gray-400 text-lg">
                  Manage and track all your property listings
                </p>
              </div>
              
              <Link
                to="/properties/create"
                className="group flex items-center space-x-2 px-6 py-3 text-sm font-medium text-white bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600 rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 transform hover:-translate-y-0.5"
              >
                <PlusIcon className="w-5 h-5 group-hover:rotate-90 transition-transform duration-200" />
                <span>Add New Property</span>
              </Link>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
              <StatCard
                title="Total Properties"
                value={properties.length}
                icon={HomeIcon}
                color="bg-gradient-to-r from-blue-500 to-indigo-500"
              />
              <StatCard
                title="Average Price"
                value={properties.length > 0 ? `$${Math.round(properties.reduce((sum, p) => sum + parseFloat(p.price), 0) / properties.length).toLocaleString()}` : '$0'}
                icon={BuildingOfficeIcon}
                color="bg-gradient-to-r from-green-500 to-emerald-500"
              />
              <StatCard
                title="Cities"
                value={new Set(properties.map(p => p.city)).size}
                icon={MagnifyingGlassIcon}
                color="bg-gradient-to-r from-purple-500 to-pink-500"
              />
            </div>

            {error ? (
              <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-2xl p-8 text-center">
                <ExclamationTriangleIcon className="w-16 h-16 text-red-500 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-red-800 dark:text-red-200 mb-2">
                  Error Loading Properties
                </h3>
                <p className="text-red-600 dark:text-red-400 mb-4">{error}</p>
                <button
                  onClick={fetchProperties}
                  className="px-6 py-3 bg-red-500 hover:bg-red-600 text-white rounded-lg transition-colors duration-200"
                >
                  Try Again
                </button>
              </div>
            ) : properties.length === 0 ? (
              <div className="bg-white dark:bg-gray-800/60 backdrop-blur-sm rounded-2xl shadow-xl border border-gray-100 dark:border-gray-700/50 p-8 md:p-12 text-center">
                <BuildingOfficeIcon className="w-24 h-24 text-gray-300 dark:text-gray-600 mx-auto mb-6" />
                <h3 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-3">
                  No Properties Found
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-8 max-w-md mx-auto">
                  Start building your property portfolio by adding your first property listing.
                </p>
                <Link
                  to="/properties/create"
                  className="inline-flex items-center space-x-2 px-8 py-4 bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600 text-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 transform hover:-translate-y-0.5"
                >
                  <PlusIcon className="w-5 h-5" />
                  <span>Add Your First Property</span>
                </Link>
              </div>
            ) : (
              <div className="bg-white/80 dark:bg-gray-800/60 backdrop-blur-sm rounded-2xl shadow-xl border border-gray-100 dark:border-gray-700/50 overflow-hidden">
                {/* Search and Filter Header */}
                <div className="bg-gradient-to-r from-blue-50 via-indigo-50 to-purple-50 dark:from-blue-900/20 dark:via-indigo-900/20 dark:to-purple-900/20 px-3 md:px-4 lg:px-6 py-4 md:py-6 border-b border-gray-100 dark:border-gray-700/50">
                  <div className="flex flex-col lg:flex-row lg:items-center gap-3 md:gap-4">
                    {/* Search */}
                    <div className="relative flex-1">
                      <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        type="text"
                        placeholder="Search properties..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-10 pr-4 py-3 border border-gray-200 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                      />
                    </div>

                    {/* Sort */}
                    <div className="flex items-center space-x-2 md:space-x-3 flex-shrink-0">
                      <FunnelIcon className="w-5 h-5 text-gray-500" />
                      <select
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value)}
                        className="px-3 md:px-4 py-2 md:py-3 border border-gray-200 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 text-sm"
                      >
                        <option value="title">Sort by Name</option>
                        <option value="city">Sort by City</option>
                        <option value="price">Price: Low to High</option>
                        <option value="price-desc">Price: High to Low</option>
                      </select>
                    </div>
                  </div>

                  {/* Results Count */}
                  <div className="mt-4 text-sm text-gray-600 dark:text-gray-400">
                    Showing {filteredAndSortedProperties.length} of {properties.length} properties
                    {searchTerm && (
                      <span className="ml-2">
                        for "<span className="font-medium text-blue-600 dark:text-blue-400">{searchTerm}</span>"
                      </span>
                    )}
                  </div>
                </div>

                {/* Enhanced Property Table */}
                <div className="overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead className="bg-gray-50 dark:bg-gray-700/50 border-b border-gray-200 dark:border-gray-600">
                        <tr>
                          <th className="px-3 md:px-4 lg:px-6 py-2 md:py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                            Property
                          </th>
                          <th className="px-3 md:px-4 lg:px-6 py-2 md:py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                            Location
                          </th>
                          <th className="px-3 md:px-4 lg:px-6 py-2 md:py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                            Price
                          </th>
                          <th className="px-3 md:px-4 lg:px-6 py-2 md:py-3 text-center text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                            Actions
                          </th>
                        </tr>
                      </thead>
                      <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                        {filteredAndSortedProperties.map((property) => (
                          <tr key={property.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/30 transition-colors duration-200">
                            <td className="px-3 md:px-4 lg:px-6 py-3 md:py-4">
                              <div className="flex items-center">
                                <div className="flex-shrink-0 w-8 h-8 md:w-10 md:h-10 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-lg flex items-center justify-center">
                                  <HomeIcon className="w-4 h-4 md:w-5 md:h-5 text-white" />
                                </div>
                                <div className="ml-2 md:ml-3 min-w-0 flex-1">
                                  <div className="text-xs md:text-sm font-medium text-gray-900 dark:text-gray-100 truncate">
                                    {property.title}
                                  </div>
                                  <div className="text-xs text-gray-500 dark:text-gray-400 truncate">
                                    {property.description}
                                  </div>
                                </div>
                              </div>
                            </td>
                            <td className="px-3 md:px-4 lg:px-6 py-3 md:py-4 whitespace-nowrap">
                              <div className="text-xs md:text-sm text-gray-900 dark:text-gray-100 font-medium">
                                {property.city}
                              </div>
                            </td>
                            <td className="px-3 md:px-4 lg:px-6 py-3 md:py-4 whitespace-nowrap">
                              <div className="text-sm md:text-base font-semibold text-green-600 dark:text-green-400">
                                ${parseFloat(property.price).toLocaleString()}
                              </div>
                            </td>
                            <td className="px-3 md:px-4 lg:px-6 py-3 md:py-4 whitespace-nowrap text-center">
                              <div className="flex items-center justify-center space-x-1">
                                <Link
                                  to={`/properties/${property.id}`}
                                  className="group inline-flex items-center px-1.5 md:px-2 py-1 md:py-1.5 text-xs font-medium text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/30 hover:bg-blue-100 dark:hover:bg-blue-900/50 rounded-md transition-all duration-200 hover:shadow-md"
                                  title="View Details"
                                >
                                  <EyeIcon className="w-3 h-3 md:w-4 md:h-4 group-hover:scale-110 transition-transform duration-200" />
                                  <span className="hidden lg:inline ml-1">View</span>
                                </Link>
                                <Link
                                  to={`/properties/edit/${property.id}`}
                                  className="group inline-flex items-center px-1.5 md:px-2 py-1 md:py-1.5 text-xs font-medium text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-900/30 hover:bg-green-100 dark:hover:bg-green-900/50 rounded-md transition-all duration-200 hover:shadow-md"
                                  title="Edit Property"
                                >
                                  <PencilIcon className="w-3 h-3 md:w-4 md:h-4 group-hover:rotate-12 transition-transform duration-200" />
                                  <span className="hidden lg:inline ml-1">Edit</span>
                                </Link>
                                <button
                                  onClick={() => handleDelete(property.id)}
                                  className="group inline-flex items-center px-1.5 md:px-2 py-1 md:py-1.5 text-xs font-medium text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-900/30 hover:bg-red-100 dark:hover:bg-red-900/50 rounded-md transition-all duration-200 hover:shadow-md"
                                  title="Delete Property"
                                >
                                  <TrashIcon className="w-3 h-3 md:w-4 md:h-4 group-hover:scale-110 transition-transform duration-200" />
                                  <span className="hidden lg:inline ml-1">Delete</span>
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Pagination Footer (for future implementation) */}
                <div className="bg-gray-50 dark:bg-gray-700/30 px-3 md:px-4 lg:px-6 py-3 md:py-4 border-t border-gray-200 dark:border-gray-600">
                  <div className="flex items-center justify-between">
                    <div className="text-sm text-gray-700 dark:text-gray-300">
                      Showing all {filteredAndSortedProperties.length} properties
                    </div>
                    <div className="text-sm text-gray-500 dark:text-gray-400">
                      {/* Pagination controls can be added here */}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default PropertyList;