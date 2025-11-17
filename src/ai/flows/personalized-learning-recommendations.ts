'use server';

/**
 * @fileOverview Provides personalized learning recommendations based on student results.
 *
 * - getPersonalizedRecommendations - A function that takes student results as input and returns personalized learning recommendations.
 * - PersonalizedRecommendationsInput - The input type for the getPersonalizedRecommendations function.
 * - PersonalizedRecommendationsOutput - The return type for the getPersonalizedRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedRecommendationsInputSchema = z.object({
  studentName: z.string().describe('The name of the student.'),
  studentId: z.string().describe('The ID of the student.'),
  className: z.string().describe('The class of the student.'),
  term: z.string().describe('The term for which the results are.'),
  year: z.number().describe('The year for which the results are.'),
  results: z.array(
    z.object({
      subject: z.string().describe('The subject name.'),
      grade: z.number().describe('The grade obtained in the subject.'),
    })
  ).describe('An array of subjects and grades for the student.'),
});
export type PersonalizedRecommendationsInput = z.infer<typeof PersonalizedRecommendationsInputSchema>;

const PersonalizedRecommendationsOutputSchema = z.object({
  recommendations: z.array(
    z.object({
      subject: z.string().describe('The subject for which the recommendation is.'),
      resource: z.string().describe('The recommended learning resource.'),
      strategy: z.string().describe('A learning strategy to improve in the subject.'),
    })
  ).describe('An array of personalized learning recommendations for each subject.'),
});
export type PersonalizedRecommendationsOutput = z.infer<typeof PersonalizedRecommendationsOutputSchema>;

export async function getPersonalizedRecommendations(input: PersonalizedRecommendationsInput): Promise<PersonalizedRecommendationsOutput> {
  return personalizedLearningRecommendationsFlow(input);
}

const personalizedLearningRecommendationsPrompt = ai.definePrompt({
  name: 'personalizedLearningRecommendationsPrompt',
  input: {schema: PersonalizedRecommendationsInputSchema},
  output: {schema: PersonalizedRecommendationsOutputSchema},
  prompt: `You are an AI system designed to provide personalized learning recommendations to students based on their results.

  Student Information:
  - Name: {{{studentName}}}
  - ID: {{{studentId}}}
  - Class: {{{className}}}
  - Term: {{{term}}}
  - Year: {{{year}}}

  Results:
  {{#each results}}
  - Subject: {{{subject}}}, Grade: {{{grade}}}
  {{/each}}

  Based on the student's results, provide specific learning resources and strategies for each subject where the student can improve.
  Focus on actionable advice and relevant resources that the student can use to enhance their understanding and achieve better grades.
  Ensure that the resources and strategies are tailored to the student's specific needs and the subjects they are struggling with.
  Provide valid links to resources, and actionable advice.
  `,
});

const personalizedLearningRecommendationsFlow = ai.defineFlow(
  {
    name: 'personalizedLearningRecommendationsFlow',
    inputSchema: PersonalizedRecommendationsInputSchema,
    outputSchema: PersonalizedRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await personalizedLearningRecommendationsPrompt(input);
    return output!;
  }
);
