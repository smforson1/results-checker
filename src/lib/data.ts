import type { ImagePlaceholder } from './placeholder-images';
import { PlaceHolderImages } from './placeholder-images';

const studentPhoto = PlaceHolderImages.find(p => p.id === 'student-photo') as ImagePlaceholder;

export type SubjectResult = {
  subject: string;
  grade: number;
  remarks: string;
};

export type StudentData = {
  studentName: string;
  studentId: string;
  className: string;
  term: string;
  year: number;
  photoUrl: string;
  results: SubjectResult[];
  overallComments: string;
  status: 'Passed' | 'Failed';
  position: string;
};

export const mockStudentData: StudentData = {
  studentName: 'Jane Doe',
  studentId: 'JHS12345',
  className: 'JHS 3',
  term: 'First Term',
  year: 2024,
  photoUrl: studentPhoto.imageUrl,
  results: [
    { subject: 'English Language', grade: 85, remarks: 'Excellent' },
    { subject: 'Mathematics', grade: 62, remarks: 'Credit' },
    { subject: 'Integrated Science', grade: 78, remarks: 'Very Good' },
    { subject: 'Social Studies', grade: 81, remarks: 'Very Good' },
    { subject: 'Asante Twi', grade: 88, remarks: 'Excellent' },
    { subject: 'ICT', grade: 95, remarks: 'Excellent' },
    { subject: 'Religious & Moral Education', grade: 75, remarks: 'Good' },
    { subject: 'French', grade: 45, remarks: 'Fail' },
    { subject: 'Career Technology', grade: 55, remarks: 'Pass' },
  ],
  overallComments: 'A brilliant and hardworking student. Keep up the good work, especially in Mathematics and French.',
  status: 'Passed',
  position: '5th / 45',
};
