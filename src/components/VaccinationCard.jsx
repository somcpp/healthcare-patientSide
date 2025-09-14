import React from 'react';

const VaccinationCard = ({ vaccination }) => {
  const statusColors = {
    pending: 'bg-yellow-100 text-yellow-800 border-yellow-200',
    completed: 'bg-green-100 text-green-800 border-green-200',
    overdue: 'bg-red-100 text-red-800 border-red-200'
  };

  const isOverdue = new Date(vaccination.dueDate) < new Date() && vaccination.status === 'pending';
  const displayStatus = isOverdue ? 'overdue' : vaccination.status;

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start mb-3">
        <h3 className="font-semibold text-gray-800">{vaccination.vaccine}</h3>
        <span className={`px-2 py-1 text-xs font-medium rounded-full border ${statusColors[displayStatus]}`}>
          {displayStatus.charAt(0).toUpperCase() + displayStatus.slice(1)}
        </span>
      </div>
      <p className="text-sm text-gray-600 mb-2">{vaccination.description}</p>
      <div className="text-sm text-gray-500">
        <span className="font-medium">Due Date:</span> {new Date(vaccination.dueDate).toLocaleDateString()}
      </div>
    </div>
  );
};

export default VaccinationCard;