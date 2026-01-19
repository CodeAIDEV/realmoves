'use server';

/**
 * @fileOverview Estimates potential commission for recruiter partners based on student profile and program.
 *
 * - estimateCommission - Function to estimate commission.
 * - CommissionEstimationInput - Input type for estimateCommission.
 * - CommissionEstimationOutput - Return type for estimateCommission.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CommissionEstimationInputSchema = z.object({
  programOfInterest: z.string().describe('The student\'s program of interest.'),
  destinationCountry: z.string().describe('The student\'s destination country.'),
  studentGPA: z.number().describe('The student\'s GPA on a 4.0 scale.'),
  studentQualifications: z.string().describe('A description of the student\'s qualifications and experience.'),
});
export type CommissionEstimationInput = z.infer<typeof CommissionEstimationInputSchema>;

const CommissionEstimationOutputSchema = z.object({
  estimatedCommission: z.number().describe('The estimated commission amount in USD.'),
  acceptanceProbability: z.number().describe('The estimated probability of student acceptance (0-1).'),
  suggestedImprovements: z.string().describe('Suggestions to improve the student\'s application profile.'),
});
export type CommissionEstimationOutput = z.infer<typeof CommissionEstimationOutputSchema>;

export async function estimateCommission(input: CommissionEstimationInput): Promise<CommissionEstimationOutput> {
  return estimateCommissionFlow(input);
}

const estimateCommissionPrompt = ai.definePrompt({
  name: 'estimateCommissionPrompt',
  input: {schema: CommissionEstimationInputSchema},
  output: {schema: CommissionEstimationOutputSchema},
  prompt: `You are an expert commission estimator for RealMoves Connect, an international student placement agency.

  Based on the following student information, estimate the potential commission, the probability of acceptance, and suggest improvements.

  Program of Interest: {{{programOfInterest}}}
  Destination Country: {{{destinationCountry}}}
  Student GPA: {{{studentGPA}}}
  Student Qualifications: {{{studentQualifications}}}

  Consider typical acceptance rates for similar programs and destinations. RealMoves Connect commission is typically 10% of the first year\'s tuition fees, which average $20,000 USD.  Provide the commission estimate in USD.
  Also, suggest optimal changes the recruiter can make to improve the likelihood of student acceptance.  Return all values.
  `,
});

const estimateCommissionFlow = ai.defineFlow(
  {
    name: 'estimateCommissionFlow',
    inputSchema: CommissionEstimationInputSchema,
    outputSchema: CommissionEstimationOutputSchema,
  },
  async input => {
    const {output} = await estimateCommissionPrompt(input);
    return output!;
  }
);
