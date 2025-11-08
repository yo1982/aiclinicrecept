
import { Patient, Doctor, DoctorSpecialty, Appointment, AppointmentType, AppointmentStatus } from './types';

export const DOCTORS: Doctor[] = [
  { id: 1, name: 'Dr. Evelyn Reed', specialty: DoctorSpecialty.CARDIOLOGY, avatarUrl: 'https://picsum.photos/id/1027/100/100' },
  { id: 2, name: 'Dr. Marcus Thorne', specialty: DoctorSpecialty.GENERAL_PRACTICE, avatarUrl: 'https://picsum.photos/id/1005/100/100' },
  { id: 3, name: 'Dr. Lena Petrova', specialty: DoctorSpecialty.DERMATOLOGY, avatarUrl: 'https://picsum.photos/id/1011/100/100' },
  { id: 4, name: 'Dr. Samuel Chen', specialty: DoctorSpecialty.PEDIATRICS, avatarUrl: 'https://picsum.photos/id/1012/100/100' },
];

export const PATIENTS: Patient[] = [
  { id: 1, name: 'Alice Johnson', dob: '1985-05-20', contact: '555-0101' },
  { id: 2, name: 'Robert Smith', dob: '1992-11-14', contact: '555-0102' },
  { id: 3, name: 'Chloe Williams', dob: '1978-02-02', contact: '555-0103' },
  { id: 4, name: 'Daniel Brown', dob: '2018-07-29', contact: '555-0104' },
  { id: 5, name: 'Emily Davis', dob: '1999-09-10', contact: '555-0105' },
];

// Helper to get next date
const getNextDate = (dayOffset: number): string => {
    const date = new Date();
    date.setDate(date.getDate() + dayOffset);
    return date.toISOString().split('T')[0];
}

export const APPOINTMENTS: Appointment[] = [
    { id: 1, patientId: 1, doctorId: 2, date: getNextDate(0), time: '10:00', type: AppointmentType.IN_PERSON, reason: 'Annual Checkup', status: AppointmentStatus.SCHEDULED },
    { id: 2, patientId: 2, doctorId: 1, date: getNextDate(0), time: '11:30', type: AppointmentType.TELEPHONE, reason: 'Follow-up on results', status: AppointmentStatus.SCHEDULED },
    { id: 3, patientId: 4, doctorId: 4, date: getNextDate(1), time: '09:00', type: AppointmentType.IN_PERSON, reason: 'Vaccination', status: AppointmentStatus.SCHEDULED },
    { id: 4, patientId: 3, doctorId: 3, date: getNextDate(1), time: '14:00', type: AppointmentType.IN_PERSON, reason: 'Skin rash', status: AppointmentStatus.SCHEDULED },
    { id: 5, patientId: 5, doctorId: 2, date: getNextDate(2), time: '16:00', type: AppointmentType.TELEPHONE, reason: 'Prescription refill', status: AppointmentStatus.SCHEDULED },
    { id: 6, patientId: 1, doctorId: 1, date: getNextDate(3), time: '10:30', type: AppointmentType.IN_PERSON, reason: 'Chest pain consultation', status: AppointmentStatus.SCHEDULED },
];
