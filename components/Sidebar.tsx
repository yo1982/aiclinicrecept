
import React from 'react';
import { DashboardIcon, CalendarIcon, StethoscopeIcon, SparklesIcon } from './Icons';

type View = 'dashboard' | 'appointments' | 'doctors' | 'ai-agent';

interface SidebarProps {
  currentView: View;
  onViewChange: (view: View) => void;
}

const NavItem: React.FC<{
  icon: React.ReactNode;
  label: string;
  isActive: boolean;
  onClick: () => void;
}> = ({ icon, label, isActive, onClick }) => (
  <button
    onClick={onClick}
    className={`flex items-center w-full px-4 py-3 text-sm font-medium rounded-lg transition-all duration-200 ${
      isActive
        ? 'bg-blue-600 text-white shadow-lg'
        : 'text-gray-600 hover:bg-blue-100 hover:text-blue-700'
    }`}
  >
    <span className="mr-3">{icon}</span>
    {label}
  </button>
);

const Sidebar: React.FC<SidebarProps> = ({ currentView, onViewChange }) => {
  return (
    <div className="flex flex-col w-64 h-screen px-4 py-8 bg-white border-r">
      <div className="flex items-center px-2 mb-10">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8 text-blue-600">
            <path d="M11.25 4.533A9.707 9.707 0 006 3a9.735 9.735 0 00-3.25.555.75.75 0 00-.5.707v14.5a.75.75 0 00.5.707A9.735 9.735 0 006 21a9.707 9.707 0 005.25-1.533" />
            <path d="M12.75 4.533A9.707 9.707 0 0118 3a9.735 9.735 0 013.25.555.75.75 0 01.5.707v14.5a.75.75 0 01-.5.707A9.735 9.735 0 0118 21a9.707 9.707 0 01-5.25-1.533" />
        </svg>
        <h2 className="ml-2 text-xl font-bold text-gray-800">ClinicSphere</h2>
      </div>
      <nav className="flex-grow space-y-2">
        <NavItem
          icon={<DashboardIcon />}
          label="Dashboard"
          isActive={currentView === 'dashboard'}
          onClick={() => onViewChange('dashboard')}
        />
        <NavItem
          icon={<CalendarIcon />}
          label="Appointments"
          isActive={currentView === 'appointments'}
          onClick={() => onViewChange('appointments')}
        />
        <NavItem
          icon={<StethoscopeIcon />}
          label="Doctors"
          isActive={currentView === 'doctors'}
          onClick={() => onViewChange('doctors')}
        />
        <NavItem
          icon={<SparklesIcon />}
          label="AI Agent"
          isActive={currentView === 'ai-agent'}
          onClick={() => onViewChange('ai-agent')}
        />
      </nav>
      <div className="mt-auto p-4 bg-gray-100 rounded-lg">
        <h4 className="font-semibold text-gray-800">Data Privacy Enabled</h4>
        <p className="text-xs text-gray-500 mt-1">All patient information is handled with the highest security standards.</p>
      </div>
    </div>
  );
};

export default Sidebar;
