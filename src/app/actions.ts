'use server';

import { z } from 'zod';
import { redirect } from 'next/navigation';

const FormSchema = z.object({
  studentId: z.string().min(1, 'Student ID is required.'),
  pin: z.string().min(1, 'PIN / Access Code is required.'),
});

export type FormState = {
  message?: string | null;
  errors?: {
    studentId?: string[];
    pin?: string[];
  };
};

export async function checkResult(prevState: FormState, formData: FormData): Promise<FormState> {
  const validatedFields = FormSchema.safeParse({
    studentId: formData.get('studentId'),
    pin: formData.get('pin'),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Validation failed. Please check your inputs.',
    };
  }

  // In a real app, you would validate the studentId and pin against a database.
  // For this demo, we'll assume any valid input is correct.
  
  redirect('/dashboard');
}
