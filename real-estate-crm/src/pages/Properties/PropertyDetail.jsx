import React, { useState, useEffect, useRef } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import Navbar from '../../components/Layout/Navbar';
import Sidebar from '../../components/Layout/Sidebar';
import LocationMap from '../../components/Maps/LocationMap';
import propertyService from '../../services/propertyService';
import documentService from '../../services/documentService';
import { useAuth } from '../../contexts/AuthContext';
import { PaperClipIcon, TrashIcon, DocumentIcon, MapPinIcon, CurrencyDollarIcon, BuildingOfficeIcon, EyeIcon, PencilIcon, ArrowLeftIcon, CloudArrowUpIcon } from '@heroicons/react/24/outline';
import { toast } from 'react-hot-toast';

const Skeleton = ({ className }) => (
  <div className={`bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 dark:from-gray-700 dark:via-gray-600 dark:to-gray-700 animate-pulse bg-[length:200%_100%] animate-shimmer ${className}`} />
);

const PropertyDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [property, setProperty] = useState(null);
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [files, setFiles] = useState([]);
  const [uploadProgress, setUploadProgress] = useState({});
  const [sortOption, setSortOption] = useState('name');
  const [isDragOver, setIsDragOver] = useState(false);
  const fileInputRef = useRef();

  useEffect(() => {
    fetchPropertyData();
  }, [id]);

  const fetchPropertyData = async () => {
    try {
      const propertyResponse = await propertyService.getProperty(id);
      setProperty(propertyResponse.data);
      const docsResponse = await documentService.getDocuments({ property: id });
      setDocuments(docsResponse.data);
    } catch (error) {
      console.error(error);
      toast.error('Failed to fetch property data');
    } finally {
      setLoading(false);
    }
  };

  const handleFilesChange = (e) => {
    const selectedFiles = e.target.files ? [...e.target.files] : [];
    setFiles(selectedFiles);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragOver(false);
    const droppedFiles = [...e.dataTransfer.files];
    setFiles((prev) => [...prev, ...droppedFiles]);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  const handleUpload = async (e) => {
    e.preventDefault();
    if (files.length === 0) return toast.error('Select files to upload.');

    const formData = new FormData();
    files.forEach((file) => formData.append('file', file));
    formData.append('property', id);

    try {
      await documentService.uploadDocument(formData, {
        onUploadProgress: (progressEvent) => {
          const percent = Math.round(
            (progressEvent.loaded * 100) / progressEvent.total
          );
          setUploadProgress({ total: percent });
        },
      });
      toast.success('Files uploaded successfully!');
      setFiles([]);
      setUploadProgress({});
      fileInputRef.current.value = null;
      fetchPropertyData();
    } catch (error) {
      console.error(error);
      toast.error('File upload failed.');
    }
  };

  const handleDeleteDocument = async (docId) => {
    if (!window.confirm('Are you sure you want to delete this document?')) return;
    try {
      await documentService.deleteDocument(docId);
      toast.success('Document deleted successfully');
      fetchPropertyData();
    } catch (error) {
      console.error(error);
      toast.error('Failed to delete document');
    }
  };

  const getFileIcon = (filename) => {
    const ext = filename.split('.').pop().toLowerCase();
    switch (ext) {
      case 'pdf': return '📄';
      case 'doc': case 'docx': return '📝';
      case 'jpg': case 'jpeg': case 'png': case 'gif': return '🖼️';
      default: return '📎';
    }
  };

  const getFileTypeColor = (filename) => {
    const ext = filename.split('.').pop().toLowerCase();
    switch (ext) {
      case 'pdf': return 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300';
      case 'doc': case 'docx': return 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300';
      case 'jpg': case 'jpeg': case 'png': case 'gif': return 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300';
      default: return 'bg-gray-100 text-gray-700 dark:bg-gray-700/50 dark:text-gray-300';
    }
  };

  const sortedDocuments = [...documents].sort((a, b) => {
    if (sortOption === 'name') return a.file_name.localeCompare(b.file_name);
    if (sortOption === 'version') return (a.version || 0) - (b.version || 0);
    return 0;
  });

  if (loading) {
    return (
      <div className="bg-gradient-to-br from-gray-50 via-blue-50/30 to-indigo-50/40 dark:from-gray-900 dark:via-gray-900 dark:to-slate-900 min-h-screen flex">
        <Sidebar />
        <div className="flex-1 flex flex-col">
          <Navbar />
          <main className="flex-1 p-4 md:p-8 md:ml-64 mt-16 md:mt-20">
            <div className="container mx-auto max-w-6xl space-y-8">
              {/* Header Skeleton */}
              <div className="flex items-center justify-between">
                <div className="space-y-4">
                  <Skeleton className="w-32 h-10 rounded-lg" />
                  <Skeleton className="w-80 h-8 rounded-md" />
                </div>
                <Skeleton className="w-32 h-10 rounded-lg" />
              </div>

              {/* Content Skeleton */}
              <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 lg:gap-8">
                <div className="lg:col-span-2 space-y-6">
                  <div className="bg-white dark:bg-gray-800/50 rounded-2xl p-8 space-y-6">
                    <Skeleton className="w-40 h-6 rounded-md" />
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <Skeleton className="w-full h-4 rounded-md" />
                      <Skeleton className="w-full h-4 rounded-md" />
                      <Skeleton className="w-full h-4 rounded-md" />
                      <Skeleton className="w-full h-4 rounded-md" />
                    </div>
                    <Skeleton className="w-full h-64 rounded-xl" />
                  </div>
                </div>
                <div className="space-y-6">
                  <Skeleton className="w-full h-80 rounded-2xl" />
                </div>
              </div>
            </div>
          </main>
        </div>
      </div>
    );
  }

  if (!property) {
    return (
      <div className="bg-gradient-to-br from-gray-50 via-blue-50/30 to-indigo-50/40 dark:from-gray-900 dark:via-gray-900 dark:to-slate-900 min-h-screen flex">
        <Sidebar />
        <div className="flex-1 flex flex-col">
          <Navbar />
          <main className="flex-1 flex items-center justify-center p-4 md:ml-64 mt-16 md:mt-20">
            <div className="text-center p-12 bg-white dark:bg-gray-800 rounded-2xl shadow-xl">
              <BuildingOfficeIcon className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-2">Property Not Found</h2>
              <p className="text-gray-600 dark:text-gray-400 mb-6">The property you're looking for doesn't exist or has been removed.</p>
              <button
                onClick={() => navigate('/properties')}
                className="px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors duration-200"
              >
                Back to Properties
              </button>
            </div>
          </main>
        </div>
      </div>
    );
  }

  const mapPosition = property.latitude && property.longitude ? [property.latitude, property.longitude] : null;

  return (
    <div className="bg-gradient-to-br from-gray-50 via-blue-50/30 to-indigo-50/40 dark:from-gray-900 dark:via-gray-900 dark:to-slate-900 min-h-screen flex transition-all duration-500">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Navbar />
        <main className="flex-1 p-4 md:p-6 lg:p-8 lg:ml-64 mt-16 md:mt-20">
          <div className="w-full max-w-6xl mx-auto space-y-6 lg:space-y-8">
            
            {/* Navigation & Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
              <div className="flex items-center space-x-4">
                <button
                  onClick={() => navigate(-1)}
                  className="group flex items-center space-x-2 px-4 py-2 text-sm font-medium text-gray-600 dark:text-gray-400 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 transition-all duration-200 hover:shadow-md"
                >
                  <ArrowLeftIcon className="w-4 h-4 group-hover:-translate-x-1 transition-transform duration-200" />
                  <span>Back</span>
                </button>
                
                {/* Breadcrumb */}
                <nav className="hidden md:flex items-center space-x-2 text-sm text-gray-500 dark:text-gray-400">
                  <Link to="/properties" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                    Properties
                  </Link>
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                  </svg>
                  <span className="text-gray-700 dark:text-gray-300">{property.title}</span>
                </nav>
              </div>

              {user && ['Admin', 'Manager'].includes(user.role) && (
                <Link
                  to={`/properties/edit/${property.id}`}
                  className="group flex items-center space-x-2 px-6 py-3 text-sm font-medium text-white bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600 rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 transform hover:-translate-y-0.5"
                >
                  <PencilIcon className="w-4 h-4 group-hover:rotate-12 transition-transform duration-200" />
                  <span>Edit Property</span>
                </Link>
              )}
            </div>

            {/* Property Title */}
            <div className="text-center md:text-left mb-8">
              <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-gray-900 via-blue-800 to-indigo-800 dark:from-gray-100 dark:via-blue-200 dark:to-indigo-200 bg-clip-text text-transparent mb-4">
                {property.title}
              </h1>
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 text-gray-600 dark:text-gray-400">
                <div className="flex items-center space-x-2">
                  <MapPinIcon className="w-5 h-5 text-blue-500" />
                  <span>{property.city}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CurrencyDollarIcon className="w-5 h-5 text-green-500" />
                  <span className="text-xl font-semibold text-green-600 dark:text-green-400">
                    ${parseFloat(property.price).toLocaleString()}
                  </span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Main Content */}
              <div className="xl:col-span-2 space-y-6 lg:space-y-8">
                {/* Property Details Card */}
                <div className="bg-white/80 dark:bg-gray-800/60 backdrop-blur-sm rounded-2xl shadow-xl border border-gray-100 dark:border-gray-700/50 overflow-hidden">
                  <div className="bg-gradient-to-r from-blue-50 via-indigo-50 to-purple-50 dark:from-blue-900/20 dark:via-indigo-900/20 dark:to-purple-900/20 px-8 py-6 border-b border-gray-100 dark:border-gray-700/50">
                    <div className="flex items-center space-x-3">
                      <div className="p-2 bg-blue-500 rounded-lg">
                        <EyeIcon className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200">
                          Property Details
                        </h2>
                        <p className="text-gray-600 dark:text-gray-400 text-sm">
                          Complete information about this property
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="p-6 lg:p-8 space-y-6 lg:space-y-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
                      <div className="space-y-4">
                        <div className="flex items-start space-x-3">
                          <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                            <BuildingOfficeIcon className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                          </div>
                          <div>
                            <h3 className="font-medium text-gray-800 dark:text-gray-200">City</h3>
                            <p className="text-gray-600 dark:text-gray-400">{property.city}</p>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-4">
                        <div className="flex items-start space-x-3">
                          <div className="p-2 bg-green-100 dark:bg-green-900/30 rounded-lg">
                            <CurrencyDollarIcon className="w-5 h-5 text-green-600 dark:text-green-400" />
                          </div>
                          <div>
                            <h3 className="font-medium text-gray-800 dark:text-gray-200">Price</h3>
                            <p className="text-green-600 dark:text-green-400 font-semibold text-lg">
                              ${parseFloat(property.price).toLocaleString()}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {property.description && (
                      <div className="pt-4 border-t border-gray-100 dark:border-gray-700">
                        <h3 className="font-medium text-gray-800 dark:text-gray-200 mb-3">Description</h3>
                        <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                          {property.description}
                        </p>
                      </div>
                    )}

                    {/* Map */}
                    {mapPosition && (
                      <div className="pt-4 border-t border-gray-100 dark:border-gray-700">
                        <div className="flex items-center space-x-2 mb-4">
                          <MapPinIcon className="w-5 h-5 text-blue-500" />
                          <h3 className="font-medium text-gray-800 dark:text-gray-200">Location</h3>
                        </div>
                        <div className="rounded-xl overflow-hidden shadow-lg border border-gray-200 dark:border-gray-600">
                          <LocationMap position={mapPosition} title={property.title} />
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Documents Sidebar */}
              <div className="space-y-6">
                <div className="bg-white/80 dark:bg-gray-800/60 backdrop-blur-sm rounded-2xl shadow-xl border border-gray-100 dark:border-gray-700/50 overflow-hidden">
                  <div className="bg-gradient-to-r from-purple-50 via-pink-50 to-red-50 dark:from-purple-900/20 dark:via-pink-900/20 dark:to-red-900/20 px-6 py-4 border-b border-gray-100 dark:border-gray-700/50">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <DocumentIcon className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                        <h3 className="font-semibold text-gray-800 dark:text-gray-200">Documents</h3>
                      </div>
                      <select
                        value={sortOption}
                        onChange={(e) => setSortOption(e.target.value)}
                        className="text-xs px-2 py-1 border border-gray-200 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-200 focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                      >
                        <option value="name">Name</option>
                        <option value="version">Version</option>
                      </select>
                    </div>
                  </div>

                  {/* Upload Zone */}
                  <div className="p-6">
                    <div
                      onDrop={handleDrop}
                      onDragOver={handleDragOver}
                      onDragLeave={handleDragLeave}
                      className={`relative p-6 border-2 border-dashed rounded-xl transition-all duration-200 ${
                        isDragOver
                          ? 'border-blue-400 bg-blue-50/50 dark:bg-blue-900/20 dark:border-blue-400'
                          : 'border-gray-300 dark:border-gray-600 hover:border-gray-400 dark:hover:border-gray-500'
                      }`}
                    >
                      <div className="text-center">
                        <CloudArrowUpIcon className={`mx-auto h-12 w-12 transition-colors duration-200 ${
                          isDragOver ? 'text-blue-500' : 'text-gray-400'
                        }`} />
                        <div className="mt-4">
                          <label htmlFor="file-upload" className="cursor-pointer">
                            <span className="text-sm font-medium text-blue-600 dark:text-blue-400 hover:text-blue-500">
                              Choose files
                            </span>
                            <input
                              id="file-upload"
                              type="file"
                              multiple
                              ref={fileInputRef}
                              onChange={handleFilesChange}
                              className="sr-only"
                            />
                            <span className="text-sm text-gray-500 dark:text-gray-400"> or drag and drop</span>
                          </label>
                          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                            PDF, DOC, images up to 10MB
                          </p>
                        </div>
                      </div>

                      {files.length > 0 && (
                        <div className="mt-4">
                          <div className="flex flex-wrap gap-2 mb-3">
                            {files.map((file, index) => (
                              <span key={index} className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300">
                                {file.name}
                              </span>
                            ))}
                          </div>
                          <button
                            onClick={handleUpload}
                            className="w-full px-4 py-2 text-sm font-medium text-white bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 rounded-lg shadow-sm transition-all duration-200 transform hover:-translate-y-0.5"
                          >
                            Upload {files.length} file{files.length > 1 ? 's' : ''}
                          </button>
                        </div>
                      )}

                      {/* Upload Progress */}
                      {uploadProgress.total && (
                        <div className="mt-4">
                          <div className="flex justify-between text-sm text-gray-600 dark:text-gray-400 mb-1">
                            <span>Uploading...</span>
                            <span>{uploadProgress.total}%</span>
                          </div>
                          <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                            <div 
                              className="bg-gradient-to-r from-green-500 to-emerald-500 h-2 rounded-full transition-all duration-300" 
                              style={{ width: `${uploadProgress.total}%` }}
                            ></div>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Document List */}
                    <div className="mt-6 space-y-3">
                      {sortedDocuments.length > 0 ? (
                        sortedDocuments.map((doc) => (
                          <div key={doc.id} className="group flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700/50 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700 transition-all duration-200">
                            <div className="flex items-center space-x-3 flex-1 min-w-0">
                              <span className="text-lg">{getFileIcon(doc.file_name)}</span>
                              <div className="flex-1 min-w-0">
                                <a 
                                  href={doc.file} 
                                  target="_blank" 
                                  rel="noopener noreferrer" 
                                  className="block text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 font-medium truncate transition-colors duration-200"
                                  title={doc.file_name}
                                >
                                  {doc.file_name}
                                </a>
                                {doc.version && (
                                  <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium mt-1 ${getFileTypeColor(doc.file_name)}`}>
                                    v{doc.version}
                                  </span>
                                )}
                              </div>
                            </div>
                            <button
                              onClick={() => handleDeleteDocument(doc.id)}
                              className="opacity-0 group-hover:opacity-100 p-2 text-red-500 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-all duration-200"
                              title="Delete Document"
                            >
                              <TrashIcon className="w-4 h-4" />
                            </button>
                          </div>
                        ))
                      ) : (
                        <div className="text-center py-8">
                          <DocumentIcon className="w-12 h-12 text-gray-300 dark:text-gray-600 mx-auto mb-3" />
                          <p className="text-gray-500 dark:text-gray-400 text-sm">
                            No documents uploaded yet
                          </p>
                          <p className="text-gray-400 dark:text-gray-500 text-xs mt-1">
                            Drag and drop files here to get started
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default PropertyDetail;