// src/pages/Profile/ProfilePage.jsx
import React, { useState, useEffect } from 'react';
import Navbar from '../../components/Layout/Navbar';
import Sidebar from '../../components/Layout/Sidebar';
import ProfileForm from '../../components/Forms/ProfileForm';
import ChangePasswordForm from '../../components/Forms/ChangePasswordForm';
import userService from '../../services/userService';

const ProfilePage = () => {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const response = await userService.getMyProfile();
      setProfile(response.data);
    } catch (error) {
      console.error('Error fetching profile:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleProfileUpdate = async (formData) => {
      const response = await userService.updateMyProfile(formData);
      setProfile(response.data); 
      return response;
  };

  return (
    <div className="bg-gray-50 dark:bg-gray-900 min-h-screen">
      <Navbar />
      <Sidebar />
      <div className="pt-20 pl-64 p-4 transition-colors duration-300">
        <div className="container mx-auto">
          <h1 className="text-3xl font-bold text-gray-800 dark:text-gray-200 mb-6">
            My Profile & Settings
          </h1>

          {loading ? (
            <p className="text-gray-500 dark:text-gray-400">Loading profile...</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
                <h2 className="text-xl font-semibold text-gray-700 dark:text-gray-300 mb-4">
                  Update Profile Information
                </h2>
                <ProfileForm profile={profile} onSubmit={handleProfileUpdate} />
              </div>
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
                <h2 className="text-xl font-semibold text-gray-700 dark:text-gray-300 mb-4">
                  Change Password
                </h2>
                <ChangePasswordForm />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;