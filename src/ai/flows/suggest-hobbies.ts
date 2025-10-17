'use server';
/**
 * @fileOverview Suggests new hobbies to the user.
 *
 * - suggestHobbies - A function that returns a list of suggested hobbies.
 * - SuggestHobbiesOutput - The return type for the suggestHobbies function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const HobbySuggestionSchema = z.object({
  name: z.string().describe('The name of the hobby.'),
  description: z.string().describe('A brief description of the hobby.'),
  category: z.enum([
    'Creative',
    'Health & Fitness',
    'Learning',
    'Gaming',
    'Social',
    'Outdoor',
    'Other',
  ]).describe('The category of the hobby.'),
});

const SuggestHobbiesOutputSchema = z.object({
  suggestions: z.array(HobbySuggestionSchema).describe('A list of suggested hobbies.'),
});

export type SuggestHobbiesOutput = z.infer<typeof SuggestHobbiesOutputSchema>;

export async function suggestHobbies(): Promise<SuggestHobbiesOutput> {
  return suggestHobbiesFlow();
}

const prompt = ai.definePrompt({
  name: 'suggestHobbiesPrompt',
  output: { schema: SuggestHobbiesOutputSchema },
  prompt: `You are a creative and encouraging friend who helps people discover new hobbies. Suggest 3 interesting and unique hobbies. For each hobby, provide a name, a short, inspiring description, and a relevant category.

  Respond in JSON format.`,
});

const suggestHobbiesFlow = ai.defineFlow(
  {
    name: 'suggestHobbiesFlow',
    outputSchema: SuggestHobbiesOutputSchema,
  },
  async () => {
    const { output } = await prompt();
    return output!;
  }
);
