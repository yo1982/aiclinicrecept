
import React, { useState } from 'react';
import { Appointment, Doctor, Patient, AppointmentType, AppointmentStatus } from '../types';
import { DOCTORS, PATIENTS } from '../constants';

interface AppointmentsViewProps {
  appointments: Appointment[];
  addAppointment: (appointment: Omit<Appointment, 'id'>) => void;
}

const AppointmentModal: React.FC<{
    isOpen: boolean;
    onClose: () => void;
    addAppointment: (appointment: Omit<Appointment, 'id'>) => void;
    selectedDate: string;
}> = ({ isOpen, onClose, addAppointment, selectedDate }) => {
    const [patientId, setPatientId] = useState<string>('');
    const [doctorId, setDoctorId] = useState<string>('');
    const [time, setTime] = useState<string>('09:00');
    const [type, setType] = useState<AppointmentType>(AppointmentType.IN_PERSON);
    const [reason, setReason] = useState<string>('');

    if (!isOpen) return null;

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if(!patientId || !doctorId || !time || !reason) {
            alert("Please fill all fields");
            return;
        }
        addAppointment({
            patientId: parseInt(patientId),
            doctorId: parseInt(doctorId),
            date: selectedDate,
            time,
            type,
            reason,
            status: AppointmentStatus.SCHEDULED,
        });
        onClose();
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
            <div className="bg-white rounded-lg shadow-xl p-8 w-full max-w-md m-4">
                <h2 className="text-2xl font-bold mb-4">Book Appointment for {new Date(selectedDate).toLocaleDateString()}</h2>
                <form onSubmit={handleSubmit}>
                    <div className="space-y-4">
                        <select value={patientId} onChange={e => setPatientId(e.target.value)} className="w-full p-2 border rounded-md">
                            <option value="">Select Patient</option>
                            {PATIENTS.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
                        </select>
                        <select value={doctorId} onChange={e => setDoctorId(e.target.value)} className="w-full p-2 border rounded-md">
                            <option value="">Select Doctor</option>
                            {DOCTORS.map(d => <option key={d.id} value={d.id}>{d.name} - {d.specialty}</option>)}
                        </select>
                        <input type="time" value={time} onChange={e => setTime(e.target.value)} className="w-full p-2 border rounded-md" />
                        <select value={type} onChange={e => setType(e.target.value as AppointmentType)} className="w-full p-2 border rounded-md">
                            <option value={AppointmentType.IN_PERSON}>In-Person</option>
                            <option value={AppointmentType.TELEPHONE}>Telephone</option>
                        </select>
                        <textarea value={reason} onChange={e => setReason(e.target.value)} placeholder="Reason for visit" className="w-full p-2 border rounded-md" rows={3}></textarea>
                    </div>
                    <div className="mt-6 flex justify-end space-x-4">
                        <button type="button" onClick={onClose} className="px-4 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300">Cancel</button>
                        <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">Book</button>
                    </div>
                </form>
            </div>
        </div>
    );
};


const AppointmentsView: React.FC<AppointmentsViewProps> = ({ appointments, addAppointment }) => {
    const [weekOffset, setWeekOffset] = useState(0);
    const [selectedDate, setSelectedDate] = useState<string>(new Date().toISOString().split('T')[0]);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const getWeekDates = () => {
        const startOfWeek = new Date();
        startOfWeek.setDate(startOfWeek.getDate() - startOfWeek.getDay() + (weekOffset * 7));
        return Array.from({ length: 7 }, (_, i) => {
            const date = new Date(startOfWeek);
            date.setDate(date.getDate() + i);
            return date;
        });
    };

    const weekDates = getWeekDates();
    const appointmentsForSelectedDate = appointments.filter(a => a.date === selectedDate);
    
    return (
        <div className="p-8">
            <h1 className="text-3xl font-bold text-gray-800 mb-8">Appointments</h1>

            <div className="bg-white p-6 rounded-xl shadow-md">
                <div className="flex justify-between items-center mb-6">
                    <button onClick={() => setWeekOffset(weekOffset - 1)} className="px-3 py-1 bg-gray-200 rounded-md">&lt; Prev</button>
                    <h2 className="text-lg font-semibold">{weekDates[0].toLocaleDateString()} - {weekDates[6].toLocaleDateString()}</h2>
                    <button onClick={() => setWeekOffset(weekOffset + 1)} className="px-3 py-1 bg-gray-200 rounded-md">Next &gt;</button>
                </div>

                <div className="grid grid-cols-7 gap-2">
                    {weekDates.map(date => {
                        const dateString = date.toISOString().split('T')[0];
                        const isSelected = dateString === selectedDate;
                        const appointmentsOnDate = appointments.filter(a => a.date === dateString);
                        return (
                            <div key={dateString} onClick={() => setSelectedDate(dateString)}
                                className={`p-3 border rounded-lg cursor-pointer transition-all ${isSelected ? 'bg-blue-600 text-white' : 'bg-gray-50 hover:bg-blue-100'}`}>
                                <p className="font-bold text-center">{date.getDate()}</p>
                                <p className="text-xs text-center opacity-75">{date.toLocaleDateString('en-US', { weekday: 'short' })}</p>
                                <div className="mt-2 flex justify-center space-x-1">
                                    {appointmentsOnDate.slice(0,3).map(a => <div key={a.id} className={`w-2 h-2 rounded-full ${isSelected ? 'bg-white' : 'bg-blue-400'}`}></div>)}
                                    {appointmentsOnDate.length > 3 && <div className={`w-2 h-2 rounded-full ${isSelected ? 'bg-white' : 'bg-blue-400'} opacity-50`}></div>}
                                </div>
                            </div>
                        );
                    })}
                </div>

                <div className="mt-8">
                    <div className="flex justify-between items-center">
                        <h3 className="text-xl font-semibold text-gray-700">Appointments for {new Date(selectedDate).toLocaleDateString()}</h3>
                        <button onClick={() => setIsModalOpen(true)} className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">+ Book New</button>
                    </div>
                    <ul className="mt-4 space-y-3">
                        {appointmentsForSelectedDate.length > 0 ? (
                            appointmentsForSelectedDate.map(app => {
                                const patient = PATIENTS.find(p => p.id === app.patientId);
                                const doctor = DOCTORS.find(d => d.id === app.doctorId);
                                return (
                                    <li key={app.id} className="p-4 bg-gray-50 rounded-lg flex justify-between items-center">
                                        <div>
                                            <p className="font-semibold">{app.time} - {patient?.name}</p>
                                            <p className="text-sm text-gray-600">with {doctor?.name} ({app.type})</p>
                                            <p className="text-xs text-gray-500">Reason: {app.reason}</p>
                                        </div>
                                        <span className={`px-2 py-1 text-xs font-semibold rounded-full ${app.status === AppointmentStatus.SCHEDULED ? 'bg-blue-100 text-blue-800' : 'bg-gray-100 text-gray-800'}`}>
                                            {app.status}
                                        </span>
                                    </li>
                                );
                            })
                        ) : (
                            <p className="text-gray-500">No appointments scheduled for this day.</p>
                        )}
                    </ul>
                </div>
            </div>
            <AppointmentModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} addAppointment={addAppointment} selectedDate={selectedDate}/>
        </div>
    );
};

export default AppointmentsView;
