// src/components/Forms/ChangePasswordForm.jsx
import React, { useState } from 'react';
import userService from '../../services/userService';

const ChangePasswordForm = () => {
  const [formData, setFormData] = useState({
    old_password: '',
    new_password1: '',
    new_password2: '',
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (formData.new_password1 !== formData.new_password2) {
      setError('New passwords do not match.');
      return;
    }

    try {
      await userService.changePassword(formData);
      setSuccess('Password updated successfully!');
      setFormData({
        old_password: '',
        new_password1: '',
        new_password2: '',
      });
    } catch (err) {
      setError('Failed to change password. Please check your current password.');
      console.error('Password change error:', err);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {error && <p className="text-red-500 text-sm">{error}</p>}
      {success && <p className="text-green-500 text-sm">{success}</p>}
      <div>
        <label htmlFor="old_password" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Current Password</label>
        <input type="password" name="old_password" id="old_password" value={formData.old_password} onChange={handleChange} required className="mt-1 block w-full border border-gray-300 dark:border-gray-600 rounded-md shadow-sm p-2 dark:bg-gray-700 dark:text-gray-200" />
      </div>
      <div>
        <label htmlFor="new_password1" className="block text-sm font-medium text-gray-700 dark:text-gray-300">New Password</label>
        <input type="password" name="new_password1" id="new_password1" value={formData.new_password1} onChange={handleChange} required className="mt-1 block w-full border border-gray-300 dark:border-gray-600 rounded-md shadow-sm p-2 dark:bg-gray-700 dark:text-gray-200" />
      </div>
      <div>
        <label htmlFor="new_password2" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Confirm New Password</label>
        <input type="password" name="new_password2" id="new_password2" value={formData.new_password2} onChange={handleChange} required className="mt-1 block w-full border border-gray-300 dark:border-gray-600 rounded-md shadow-sm p-2 dark:bg-gray-700 dark:text-gray-200" />
      </div>
      <div className="flex justify-end">
        <button type="submit" className="px-4 py-2 text-sm font-medium text-white bg-blue-500 rounded-md hover:bg-blue-600 dark:bg-blue-400 dark:hover:bg-blue-500">
          Change Password
        </button>
      </div>
    </form>
  );
};

export default ChangePasswordForm;