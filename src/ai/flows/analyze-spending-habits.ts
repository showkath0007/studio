'use server';
/**
 * @fileOverview Analyzes user spending habits and provides personalized financial tips.
 *
 * - analyzeSpendingHabits - A function that takes spending data and returns financial tips.
 * - AnalyzeSpendingHabitsInput - The input type for the analyzeSpendingHabits function.
 * - AnalyzeSpendingHabitsOutput - The return type for the analyzeSpendingHabits function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeSpendingHabitsInputSchema = z.object({
  spendingData: z.string().describe('A detailed log of the user\'s spending habits, including dates, amounts, and categories.'),
});
export type AnalyzeSpendingHabitsInput = z.infer<typeof AnalyzeSpendingHabitsInputSchema>;

const AnalyzeSpendingHabitsOutputSchema = z.object({
  summary: z.string().describe('A summary of the user\'s spending habits.'),
  tips: z.array(z.string()).describe('Personalized tips on how to improve the user\'s financial situation.'),
});
export type AnalyzeSpendingHabitsOutput = z.infer<typeof AnalyzeSpendingHabitsOutputSchema>;

export async function analyzeSpendingHabits(input: AnalyzeSpendingHabitsInput): Promise<AnalyzeSpendingHabitsOutput> {
  return analyzeSpendingHabitsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeSpendingHabitsPrompt',
  input: {schema: AnalyzeSpendingHabitsInputSchema},
  output: {schema: AnalyzeSpendingHabitsOutputSchema},
  prompt: `You are a financial advisor. Analyze the following spending data and provide a summary of the user\'s spending habits, as well as personalized tips on how to improve their financial situation.

Spending Data: {{{spendingData}}}

Respond in JSON format:
{
  "summary": "...",
  "tips": ["...", "..."]
}`,
});

const analyzeSpendingHabitsFlow = ai.defineFlow(
  {
    name: 'analyzeSpendingHabitsFlow',
    inputSchema: AnalyzeSpendingHabitsInputSchema,
    outputSchema: AnalyzeSpendingHabitsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
