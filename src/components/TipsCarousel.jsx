import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { healthTips } from '../data/mockData';

const TipsCarousel = () => {
  const [currentTip, setCurrentTip] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTip((prev) => (prev + 1) % healthTips.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const nextTip = () => {
    setCurrentTip((prev) => (prev + 1) % healthTips.length);
  };

  const prevTip = () => {
    setCurrentTip((prev) => (prev - 1 + healthTips.length) % healthTips.length);
  };

  return (
    <div className="relative bg-gradient-to-r from-blue-50 to-indigo-100 rounded-lg p-6 overflow-hidden">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-800">Daily Health Tips</h3>
        <div className="flex space-x-2">
          <button
            onClick={prevTip}
            className="p-1 rounded-full bg-white shadow hover:shadow-md transition-shadow"
          >
            <ChevronLeft className="h-4 w-4 text-gray-600" />
          </button>
          <button
            onClick={nextTip}
            className="p-1 rounded-full bg-white shadow hover:shadow-md transition-shadow"
          >
            <ChevronRight className="h-4 w-4 text-gray-600" />
          </button>
        </div>
      </div>
      
      <div className="flex items-center space-x-4">
        <span className="text-3xl">{healthTips[currentTip].icon}</span>
        <div>
          <h4 className="font-medium text-gray-800 mb-1">{healthTips[currentTip].title}</h4>
          <p className="text-sm text-gray-600">{healthTips[currentTip].description}</p>
        </div>
      </div>
      
      <div className="flex space-x-1 mt-4">
        {healthTips.map((_, index) => (
          <div
            key={index}
            className={`h-1 w-8 rounded ${
              index === currentTip ? 'bg-blue-500' : 'bg-gray-300'
            } transition-colors duration-300`}
          />
        ))}
      </div>
    </div>
  );
};

export default TipsCarousel;