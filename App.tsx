
import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import AppointmentsView from './components/AppointmentsView';
import DoctorsView from './components/DoctorsView';
import AIAgentView from './components/AIAgentView';
import { Appointment } from './types';
import { APPOINTMENTS } from './constants';

type View = 'dashboard' | 'appointments' | 'doctors' | 'ai-agent';

const PatientPortalView: React.FC<{ onExit: () => void }> = ({ onExit }) => {
    // This is a simplified view for patient booking
    return (
        <div className="fixed inset-0 bg-gray-800 bg-opacity-75 z-50 flex items-center justify-center">
            <div className="bg-white rounded-lg shadow-2xl p-8 w-full max-w-lg m-4 transform transition-all animate-fade-in">
                <h2 className="text-2xl font-bold text-gray-800 mb-2">Book Your Appointment</h2>
                <p className="text-gray-600 mb-6">Welcome to our secure patient portal.</p>
                {/* Simplified booking form for patients */}
                <div className="space-y-4">
                     <input type="text" placeholder="Your Full Name" className="w-full p-3 border rounded-md" />
                     <input type="tel" placeholder="Your Phone Number" className="w-full p-3 border rounded-md" />
                     <select className="w-full p-3 border rounded-md">
                        <option>Select Doctor</option>
                        <option>Dr. Evelyn Reed</option>
                        <option>Dr. Marcus Thorne</option>
                     </select>
                     <input type="date" className="w-full p-3 border rounded-md" />
                     <textarea placeholder="Reason for your visit..." className="w-full p-3 border rounded-md" rows={3}></textarea>
                </div>
                <div className="mt-6 flex justify-between items-center">
                    <button onClick={onExit} className="text-sm text-gray-600 hover:underline">Exit Portal</button>
                    <button className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-md hover:bg-blue-700">Request Appointment</button>
                </div>
            </div>
        </div>
    );
};

const App: React.FC = () => {
    const [currentView, setCurrentView] = useState<View>('dashboard');
    const [isPatientPortal, setIsPatientPortal] = useState(false);
    const [appointments, setAppointments] = useState<Appointment[]>(APPOINTMENTS);

    const addAppointment = (newAppointmentData: Omit<Appointment, 'id'>) => {
        const newAppointment: Appointment = {
            ...newAppointmentData,
            id: appointments.length + 1,
        };
        setAppointments(prev => [...prev, newAppointment]);
    };

    const renderView = () => {
        switch (currentView) {
            case 'dashboard':
                return <Dashboard appointments={appointments} />;
            case 'appointments':
                return <AppointmentsView appointments={appointments} addAppointment={addAppointment} />;
            case 'doctors':
                return <DoctorsView />;
            case 'ai-agent':
                return <AIAgentView />;
            default:
                return <Dashboard appointments={appointments}/>;
        }
    };

    return (
        <div className="flex min-h-screen bg-gray-100 font-sans">
            <Sidebar currentView={currentView} onViewChange={setCurrentView} />
            <main className="flex-1">
                <header className="bg-white p-4 border-b flex justify-end items-center">
                    <div className="flex items-center space-x-4">
                        <span className="text-sm font-medium text-gray-600">Reception Mode</span>
                         <label htmlFor="portal-toggle" className="flex items-center cursor-pointer">
                            <div className="relative">
                                <input type="checkbox" id="portal-toggle" className="sr-only" checked={isPatientPortal} onChange={() => setIsPatientPortal(!isPatientPortal)}/>
                                <div className="block bg-gray-600 w-14 h-8 rounded-full"></div>
                                <div className="dot absolute left-1 top-1 bg-white w-6 h-6 rounded-full transition"></div>
                            </div>
                            <style>{`
                                input:checked ~ .dot {
                                    transform: translateX(100%);
                                    background-color: #34D399;
                                }
                                input:checked ~ .block {
                                    background-color: #A7F3D0;
                                }
                            `}</style>
                        </label>
                        <span className="text-sm font-medium text-gray-600">Patient Portal</span>
                    </div>
                </header>
                <div className="overflow-y-auto" style={{height: 'calc(100vh - 65px)'}}>
                    {renderView()}
                </div>
            </main>
            {isPatientPortal && <PatientPortalView onExit={() => setIsPatientPortal(false)} />}
        </div>
    );
};

export default App;
