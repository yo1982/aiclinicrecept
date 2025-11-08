
import React from 'react';
import { DOCTORS } from '../constants';
import { StethoscopeIcon } from './Icons';

const DoctorsView: React.FC = () => {
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Our Doctors</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {DOCTORS.map(doctor => (
          <div key={doctor.id} className="bg-white rounded-xl shadow-md p-6 text-center flex flex-col items-center transform hover:scale-105 transition-transform duration-300">
            <img 
              src={doctor.avatarUrl} 
              alt={doctor.name}
              className="w-24 h-24 rounded-full mb-4 ring-4 ring-blue-200"
            />
            <h2 className="text-xl font-bold text-gray-800">{doctor.name}</h2>
            <p className="text-blue-600 font-medium">{doctor.specialty}</p>
            <div className="mt-4 border-t pt-4 w-full">
                <p className="text-sm text-gray-500">Available for In-Person and Telephone consultations.</p>
            </div>
            <button className="mt-4 px-4 py-2 bg-blue-100 text-blue-700 text-sm font-semibold rounded-full hover:bg-blue-200 transition-colors">
                View Schedule
            </button>
          </div>
        ))}
         <div className="bg-gray-50 border-2 border-dashed rounded-xl p-6 text-center flex flex-col items-center justify-center cursor-pointer hover:bg-gray-100 hover:border-blue-500 transition-all">
            <div className="w-16 h-16 rounded-full bg-gray-200 flex items-center justify-center mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8 text-gray-500">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                </svg>
            </div>
            <h2 className="text-lg font-semibold text-gray-600">Add New Doctor</h2>
            <p className="text-sm text-gray-500">Expand the team</p>
          </div>
      </div>
    </div>
  );
};

export default DoctorsView;
