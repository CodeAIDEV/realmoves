'use server';

/**
 * @fileOverview A personalized program recommendation AI agent.
 *
 * - personalizedProgramRecommendation - A function that handles the program recommendation process.
 * - PersonalizedProgramRecommendationInput - The input type for the personalizedProgramRecommendation function.
 * - PersonalizedProgramRecommendationOutput - The return type for the personalizedProgramRecommendation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedProgramRecommendationInputSchema = z.object({
  academicBackground: z
    .string()
    .describe('A description of the student\'s academic background.'),
  interests: z.string().describe('The student\'s interests.'),
  destinationCountry: z.string().describe('The student\'s desired destination country.'),
});
export type PersonalizedProgramRecommendationInput = z.infer<
  typeof PersonalizedProgramRecommendationInputSchema
>;

const PersonalizedProgramRecommendationOutputSchema = z.object({
  programRecommendations: z
    .string()
    .describe('A list of program recommendations based on the student\'s background and interests.'),
  reasoning: z
    .string()
    .describe('The reasoning behind the program recommendations.'),
});
export type PersonalizedProgramRecommendationOutput = z.infer<
  typeof PersonalizedProgramRecommendationOutputSchema
>;

export async function personalizedProgramRecommendation(
  input: PersonalizedProgramRecommendationInput
): Promise<PersonalizedProgramRecommendationOutput> {
  return personalizedProgramRecommendationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedProgramRecommendationPrompt',
  input: {schema: PersonalizedProgramRecommendationInputSchema},
  output: {schema: PersonalizedProgramRecommendationOutputSchema},
  prompt: `You are an expert academic advisor specializing in international education.

You will use this information to recommend programs to the student, and explain your reasoning.

Student Academic Background: {{{academicBackground}}}
Student Interests: {{{interests}}}
Destination Country: {{{destinationCountry}}}

Based on the student's background and interests, recommend a few programs and explain your reasoning.
`,
});

const personalizedProgramRecommendationFlow = ai.defineFlow(
  {
    name: 'personalizedProgramRecommendationFlow',
    inputSchema: PersonalizedProgramRecommendationInputSchema,
    outputSchema: PersonalizedProgramRecommendationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
