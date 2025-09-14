import React from 'react';
import AnnouncementCard from '../components/announcementCard';
import { announcements } from '../data/mockData';

const AnnouncementsPage = () => {
  // TODO: Replace with actual API call
  const fetchAllAnnouncements = () => {
    console.log('Fetching all announcements from backend...');
    // return fetch('/api/announcements').then(res => res.json());
  };

  return (
    <div className="space-y-6">
      <div className="border-b border-gray-200 pb-4">
        <h1 className="text-3xl font-bold text-gray-800">Health Announcements</h1>
        <p className="text-gray-600 mt-1">Stay updated with the latest health news and community updates</p>
      </div>
      
      <div className="space-y-4">
        {announcements.map(announcement => (
          <AnnouncementCard
            key={announcement.id}
            announcement={announcement}
            isPreview={false}
          />
        ))}
      </div>
    </div>
  );
};

export default AnnouncementsPage;