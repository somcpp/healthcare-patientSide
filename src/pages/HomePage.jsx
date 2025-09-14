import React from 'react';
import TipsCarousel from '../components/TipsCarousel';
import AnnouncementCard from '../components/announcementCard'
import { announcements } from '../data/mockData';

const HomePage = ({ onPageChange }) => {
  // TODO: Replace with actual API call
  const fetchHealthTips = () => {
    console.log('Fetching health tips from backend...');
    // return fetch('/api/health-tips').then(res => res.json());
  };

  const fetchLatestAnnouncements = () => {
    console.log('Fetching latest announcements from backend...');
    // return fetch('/api/announcements/latest').then(res => res.json());
  };

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-2xl text-white p-8 md:p-12">
        <div className="max-w-3xl">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Welcome to Your Health Journey
          </h1>
          <p className="text-xl md:text-2xl mb-6 text-blue-100">
            Manage your health records, track vaccinations, and stay updated with the latest health information.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={() => onPageChange('profile')}
              className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-50 transition-colors text-center"
            >
              Update Profile
            </button>
            <button
              onClick={() => onPageChange('vaccinations')}
              className="border border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors text-center"
            >
              Check Vaccinations
            </button>
          </div>
        </div>
      </div>

      {/* Health Tips Section */}
      <div className="space-y-4">
        <h2 className="text-2xl font-bold text-gray-800">Health Tips</h2>
        <TipsCarousel />
      </div>

      {/* Latest Announcements Preview */}
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-bold text-gray-800">Latest Announcements</h2>
          <button
            onClick={() => onPageChange('announcements')}
            className="text-blue-600 hover:text-blue-700 font-medium"
          >
            View All
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {announcements.slice(0, 2).map(announcement => (
            <AnnouncementCard
              key={announcement.id}
              announcement={announcement}
              isPreview={true}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default HomePage;