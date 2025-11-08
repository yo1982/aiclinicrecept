
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Appointment, Doctor, Patient } from '../types';
import { DOCTORS, PATIENTS } from '../constants';

interface DashboardProps {
  appointments: Appointment[];
}

const getUpcomingAppointments = (appointments: Appointment[]) => {
  const today = new Date().toISOString().split('T')[0];
  return appointments
    .filter(a => a.date >= today)
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
    .slice(0, 5);
};

const getAppointmentChartData = (appointments: Appointment[]) => {
    const data: { [key: string]: number } = {};
    const today = new Date();
    for(let i=0; i<7; i++){
        const date = new Date(today);
        date.setDate(today.getDate() + i);
        const dateString = date.toISOString().split('T')[0];
        data[dateString] = 0;
    }

    appointments.forEach(app => {
        if(data[app.date] !== undefined){
            data[app.date]++;
        }
    });

    return Object.keys(data).map(date => ({
        name: new Date(date).toLocaleDateString('en-US', { weekday: 'short' }),
        appointments: data[date]
    }));
};

const StatCard: React.FC<{ title: string; value: string; color: string }> = ({ title, value, color }) => (
  <div className="bg-white p-6 rounded-xl shadow-md flex-1">
    <h3 className="text-sm font-medium text-gray-500">{title}</h3>
    <p className={`text-3xl font-bold ${color}`}>{value}</p>
  </div>
);

const Dashboard: React.FC<DashboardProps> = ({ appointments }) => {
  const upcomingAppointments = getUpcomingAppointments(appointments);
  const chartData = getAppointmentChartData(appointments);

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Dashboard</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <StatCard title="Today's Appointments" value={appointments.filter(a => a.date === new Date().toISOString().split('T')[0]).length.toString()} color="text-blue-600" />
        <StatCard title="Total Doctors" value={DOCTORS.length.toString()} color="text-green-600" />
        <StatCard title="Active Patients" value={PATIENTS.length.toString()} color="text-purple-600" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-md">
            <h2 className="text-lg font-semibold text-gray-700 mb-4">Appointments This Week</h2>
            <ResponsiveContainer width="100%" height={300}>
                <BarChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="name" tick={{ fill: '#6B7280', fontSize: 12 }} />
                    <YAxis allowDecimals={false} tick={{ fill: '#6B7280', fontSize: 12 }} />
                    <Tooltip contentStyle={{ backgroundColor: '#ffffff', border: '1px solid #e5e7eb', borderRadius: '0.5rem' }} />
                    <Legend wrapperStyle={{ fontSize: '14px' }}/>
                    <Bar dataKey="appointments" fill="#3B82F6" name="Appointments" barSize={30} radius={[4, 4, 0, 0]} />
                </BarChart>
            </ResponsiveContainer>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-md">
          <h2 className="text-lg font-semibold text-gray-700 mb-4">Upcoming Appointments</h2>
          <ul className="space-y-4">
            {upcomingAppointments.length > 0 ? (
              upcomingAppointments.map(app => {
                const patient = PATIENTS.find(p => p.id === app.patientId);
                const doctor = DOCTORS.find(d => d.id === app.doctorId);
                return (
                  <li key={app.id} className="flex items-center space-x-3">
                     <img src={doctor?.avatarUrl} alt={doctor?.name} className="w-10 h-10 rounded-full"/>
                    <div>
                      <p className="font-semibold text-sm text-gray-800">{patient?.name}</p>
                      <p className="text-xs text-gray-500">with {doctor?.name}</p>
                      <p className="text-xs text-gray-500">{new Date(app.date).toLocaleDateString()} at {app.time}</p>
                    </div>
                  </li>
                );
              })
            ) : (
              <p className="text-sm text-gray-500">No upcoming appointments.</p>
            )}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
