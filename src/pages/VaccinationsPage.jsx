import React from 'react';
import VaccinationCard from '../components/VaccinationCard';
import { vaccinationSchedule } from '../data/mockData';

const VaccinationsPage = () => {
  // TODO: Replace with actual API call
  const fetchVaccinationSchedule = () => {
    console.log('Fetching vaccination schedule from backend...');
    // return fetch('/api/vaccinations').then(res => res.json());
  };

  const pendingVaccinations = vaccinationSchedule.filter(v => v.status === 'pending');
  const completedVaccinations = vaccinationSchedule.filter(v => v.status === 'completed');

  return (
    <div className="space-y-6">
      <div className="border-b border-gray-200 pb-4">
        <h1 className="text-3xl font-bold text-gray-800">Vaccination Schedule</h1>
        <p className="text-gray-600 mt-1">Keep track of your vaccination history and upcoming shots</p>
      </div>

      {pendingVaccinations.length > 0 && (
        <div className="space-y-4">
          <h2 className="text-xl font-semibold text-gray-800">Upcoming Vaccinations</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {pendingVaccinations.map(vaccination => (
              <VaccinationCard key={vaccination.id} vaccination={vaccination} />
            ))}
          </div>
        </div>
      )}

      {completedVaccinations.length > 0 && (
        <div className="space-y-4">
          <h2 className="text-xl font-semibold text-gray-800">Completed Vaccinations</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {completedVaccinations.map(vaccination => (
              <VaccinationCard key={vaccination.id} vaccination={vaccination} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default VaccinationsPage;