// src/components/Forms/PropertyForm.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const PropertyForm = ({ property, onSubmit }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    price: '',
    city: '',
    latitude: '',
    longitude: '',
    category: 'RESIDENTIAL',
    status: 'AVAILABLE',
    photos: []
  });

  const navigate = useNavigate();

  useEffect(() => {
    if (property) {
      setFormData({
        title: property.title || '',
        description: property.description || '',
        price: property.price || '',
        city: property.city || '',
        latitude: property.latitude || '',
        longitude: property.longitude || '',
        category: property.category || 'RESIDENTIAL',
        status: property.status || 'AVAILABLE',
        photos: [] // reset photos on edit, they’re handled separately
      });
    }
  }, [property]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      photos: Array.from(e.target.files),
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = new FormData();
      Object.keys(formData).forEach((key) => {
        if (key === 'photos') {
          formData.photos.forEach((photo) => data.append('photos', photo));
        } else {
          data.append(key, formData[key]);
        }
      });

      await onSubmit(data);
      navigate('/properties');
    } catch (error) {
      console.error('Submission failed:', error);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6" encType="multipart/form-data">
      {/* Title */}
      <div>
        <label htmlFor="title" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Title</label>
        <input type="text" name="title" id="title" value={formData.title} onChange={handleChange} required className="mt-1 block w-full border rounded-md p-2 dark:bg-gray-700 dark:text-gray-200" />
      </div>

      {/* Description */}
      <div>
        <label htmlFor="description" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Description</label>
        <textarea name="description" id="description" value={formData.description} onChange={handleChange} className="mt-1 block w-full border rounded-md p-2 dark:bg-gray-700 dark:text-gray-200" rows="4"></textarea>
      </div>

      {/* Price */}
      <div>
        <label htmlFor="price" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Price</label>
        <input type="number" name="price" id="price" value={formData.price} onChange={handleChange} required className="mt-1 block w-full border rounded-md p-2 dark:bg-gray-700 dark:text-gray-200" />
      </div>

      {/* City */}
      <div>
        <label htmlFor="city" className="block text-sm font-medium text-gray-700 dark:text-gray-300">City</label>
        <input type="text" name="city" id="city" value={formData.city} onChange={handleChange} required className="mt-1 block w-full border rounded-md p-2 dark:bg-gray-700 dark:text-gray-200" />
      </div>

      {/* Latitude / Longitude */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label htmlFor="latitude" className="block text-sm font-medium">Latitude</label>
          <input type="number" step="any" name="latitude" id="latitude" value={formData.latitude} onChange={handleChange} className="mt-1 block w-full border rounded-md p-2 dark:bg-gray-700 dark:text-gray-200" />
        </div>
        <div>
          <label htmlFor="longitude" className="block text-sm font-medium">Longitude</label>
          <input type="number" step="any" name="longitude" id="longitude" value={formData.longitude} onChange={handleChange} className="mt-1 block w-full border rounded-md p-2 dark:bg-gray-700 dark:text-gray-200" />
        </div>
      </div>

      {/* Category */}
      <div>
        <label htmlFor="category" className="block text-sm font-medium">Category</label>
        <select name="category" id="category" value={formData.category} onChange={handleChange} className="mt-1 block w-full border rounded-md p-2 dark:bg-gray-700 dark:text-gray-200">
          <option value="RESIDENTIAL">Residential</option>
          <option value="COMMERCIAL">Commercial</option>
          <option value="RENTAL">Rental</option>
          <option value="SALE">Sale</option>
        </select>
      </div>

      {/* Status */}
      <div>
        <label htmlFor="status" className="block text-sm font-medium">Status</label>
        <select name="status" id="status" value={formData.status} onChange={handleChange} className="mt-1 block w-full border rounded-md p-2 dark:bg-gray-700 dark:text-gray-200">
          <option value="AVAILABLE">Available</option>
          <option value="UNDER_CONTRACT">Under Contract</option>
          <option value="SOLD">Sold</option>
          <option value="RENTED">Rented</option>
        </select>
      </div>

      {/* Photos */}
      <div>
        <label htmlFor="photos" className="block text-sm font-medium">Upload Photos</label>
        <input type="file" name="photos" id="photos" multiple accept="image/*" onChange={handleFileChange} className="mt-1 block w-full text-sm text-gray-500 dark:text-gray-300" />
      </div>

      {/* Actions */}
      <div className="flex justify-end space-x-4">
        <button type="button" onClick={() => navigate(-1)} className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-200 rounded-md hover:bg-gray-300">
          Cancel
        </button>
        <button type="submit" className="px-4 py-2 text-sm font-medium text-white bg-blue-500 rounded-md hover:bg-blue-600">
          {property ? 'Update Property' : 'Create Property'}
        </button>
      </div>
    </form>
  );
};

export default PropertyForm;
