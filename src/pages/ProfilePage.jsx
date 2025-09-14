import React from 'react';
import ProfileForm from '../components/ProfileForm';

const ProfilePage = () => {
  // TODO: Replace with actual API call to fetch existing profile
  const fetchUserProfile = () => {
    console.log('Fetching user profile from backend...');
    // return fetch('/api/user/profile').then(res => res.json());
  };

  return (
    <div className="space-y-6">
      <div className="border-b border-gray-200 pb-4">
        <h1 className="text-3xl font-bold text-gray-800">My Profile</h1>
        <p className="text-gray-600 mt-1">Manage your personal and health information</p>
      </div>
      
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <ProfileForm />
      </div>
    </div>
  );
};

export default ProfilePage;