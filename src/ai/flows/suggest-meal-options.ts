'use server';

/**
 * @fileOverview A flow to suggest meal options based on user history and current time.
 *
 * - suggestMealOptions - A function that suggests meal options.
 * - SuggestMealOptionsInput - The input type for the suggestMealOptions function.
 * - SuggestMealOptionsOutput - The return type for the suggestMealOptions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestMealOptionsInputSchema = z.object({
  userId: z.string().describe('The ID of the user.'),
  currentTime: z.string().describe('The current time in ISO format.'),
});
export type SuggestMealOptionsInput = z.infer<typeof SuggestMealOptionsInputSchema>;

const SuggestMealOptionsOutputSchema = z.object({
  suggestedMeals: z.array(z.string()).describe('An array of suggested meal options.'),
});
export type SuggestMealOptionsOutput = z.infer<typeof SuggestMealOptionsOutputSchema>;

export async function suggestMealOptions(input: SuggestMealOptionsInput): Promise<SuggestMealOptionsOutput> {
  return suggestMealOptionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestMealOptionsPrompt',
  input: {schema: SuggestMealOptionsInputSchema},
  output: {schema: SuggestMealOptionsOutputSchema},
  prompt: `You are a canteen assistant AI. You suggest meal options to users based on their past preferences and the current time.\n\nUser ID: {{{userId}}}\nCurrent Time: {{{currentTime}}}\n\nSuggest meal options:`,
});

const suggestMealOptionsFlow = ai.defineFlow(
  {
    name: 'suggestMealOptionsFlow',
    inputSchema: SuggestMealOptionsInputSchema,
    outputSchema: SuggestMealOptionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
