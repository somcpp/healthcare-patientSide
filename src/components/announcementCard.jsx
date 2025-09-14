import React from 'react';
import { AlertCircle, Clock, CheckCircle } from 'lucide-react';

const AnnouncementCard = ({ announcement, isPreview = false }) => {
  const priorityColors = {
    high: 'border-red-200 bg-red-50',
    medium: 'border-yellow-200 bg-yellow-50',
    low: 'border-green-200 bg-green-50'
  };

  const priorityIcons = {
    high: <AlertCircle className="h-4 w-4 text-red-500" />,
    medium: <Clock className="h-4 w-4 text-yellow-500" />,
    low: <CheckCircle className="h-4 w-4 text-green-500" />
  };

  return (
    <div className={`border rounded-lg p-4 ${priorityColors[announcement.priority]} hover:shadow-md transition-shadow`}>
      <div className="flex items-start justify-between mb-2">
        <div className="flex items-center space-x-2">
          {priorityIcons[announcement.priority]}
          <h3 className="font-semibold text-gray-800">{announcement.title}</h3>
        </div>
        <span className="text-xs text-gray-500">{announcement.date}</span>
      </div>
      <p className={`text-gray-600 ${isPreview ? 'line-clamp-2' : ''}`}>
        {isPreview ? announcement.description.substring(0, 120) + '...' : announcement.description}
      </p>
    </div>
  );
};

export default AnnouncementCard;