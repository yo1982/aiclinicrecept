
export interface Patient {
  id: number;
  name: string;
  dob: string;
  contact: string;
}

export enum DoctorSpecialty {
  GENERAL_PRACTICE = 'General Practice',
  CARDIOLOGY = 'Cardiology',
  DERMATOLOGY = 'Dermatology',
  ORTHOPEDICS = 'Orthopedics',
  PEDIATRICS = 'Pediatrics',
}

export interface Doctor {
  id: number;
  name: string;
  specialty: DoctorSpecialty;
  avatarUrl: string;
}

export enum AppointmentType {
  IN_PERSON = 'In-Person',
  TELEPHONE = 'Telephone',
}

export enum AppointmentStatus {
  SCHEDULED = 'Scheduled',
  COMPLETED = 'Completed',
  CANCELLED = 'Cancelled',
}

export interface Appointment {
  id: number;
  patientId: number;
  doctorId: number;
  date: string; // YYYY-MM-DD
  time: string; // HH:MM
  type: AppointmentType;
  reason: string;
  status: AppointmentStatus;
}

export interface AIAnalysisResult {
    intent: 'BOOKING' | 'INQUIRY' | 'CANCELLATION' | 'OTHER' | 'ERROR';
    patientName?: string;
    doctorName?: string;
    requestedDate?: string;
    reason?: string;
    suggestedReply: string;
    urgency: 'LOW' | 'MEDIUM' | 'HIGH' | 'EMERGENCY';
}
