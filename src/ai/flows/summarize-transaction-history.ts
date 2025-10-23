'use server';
/**
 * @fileOverview Summarizes an employee's transaction history.
 *
 * - summarizeTransactionHistory - A function that summarizes the transaction history for a given employee.
 * - SummarizeTransactionHistoryInput - The input type for the summarizeTransactionHistory function.
 * - SummarizeTransactionHistoryOutput - The return type for the summarizeTransactionHistory function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeTransactionHistoryInputSchema = z.object({
  employeeId: z.string().describe('The ID of the employee.'),
  transactionHistory: z.string().describe('The transaction history of the employee, as a string.'),
});
export type SummarizeTransactionHistoryInput = z.infer<typeof SummarizeTransactionHistoryInputSchema>;

const SummarizeTransactionHistoryOutputSchema = z.object({
  summary: z.string().describe('A summary of the employee\'s transaction history.'),
});
export type SummarizeTransactionHistoryOutput = z.infer<typeof SummarizeTransactionHistoryOutputSchema>;

export async function summarizeTransactionHistory(input: SummarizeTransactionHistoryInput): Promise<SummarizeTransactionHistoryOutput> {
  return summarizeTransactionHistoryFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeTransactionHistoryPrompt',
  input: {schema: SummarizeTransactionHistoryInputSchema},
  output: {schema: SummarizeTransactionHistoryOutputSchema},
  prompt: `You are an AI assistant that summarizes transaction histories for employees.

  Summarize the following transaction history for employee ID {{{employeeId}}}.:

  {{{transactionHistory}}}

  Provide a concise summary of their spending habits and meal choices.
`,
});

const summarizeTransactionHistoryFlow = ai.defineFlow(
  {
    name: 'summarizeTransactionHistoryFlow',
    inputSchema: SummarizeTransactionHistoryInputSchema,
    outputSchema: SummarizeTransactionHistoryOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
