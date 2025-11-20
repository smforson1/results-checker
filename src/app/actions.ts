'use server';

import { z } from 'zod';
import { redirect } from 'next/navigation';

const FormSchema = z.object({
  studentId: z.string().min(1, 'Student ID is required.'),
  pin: z.string().min(1, 'PIN / Access Code is required.'),
  semester: z.string().min(1, 'Semester is required.'),
  year: z.string().min(1, 'Academic year is required.'),
});

export type FormState = {
  message?: string | null;
  errors?: {
    studentId?: string[];
    pin?: string[];
    semester?: string[];
    year?: string[];
  };
};

export async function checkResult(prevState: FormState, formData: FormData): Promise<FormState> {
  const validatedFields = FormSchema.safeParse({
    studentId: formData.get('studentId'),
    pin: formData.get('pin'),
    semester: formData.get('semester'),
    year: formData.get('year'),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Validation failed. Please check your inputs.',
    };
  }

  // In a real app, you would validate the studentId and pin against a database.
  // For this demo, we'll use hardcoded credentials.
  const { studentId, pin, semester, year } = validatedFields.data;

  if (studentId !== 'JHS12345' || pin !== '12345') {
    return {
      ...prevState,
      message: 'Invalid credentials. Please check your Student ID and PIN.',
    };
  }
  
  // You can now use semester and year to fetch specific results
  // For now, we'll redirect to dashboard with query params
  redirect(`/dashboard?semester=${semester}&year=${year}`);
}
