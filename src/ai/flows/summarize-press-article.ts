'use server';
/**
 * @fileOverview A Genkit flow for summarizing press articles.
 *
 * - summarizePressArticle - A function that handles the press article summarization process.
 * - SummarizePressArticleInput - The input type for the summarizePressArticle function.
 * - SummarizePressArticleOutput - The return type for the summarizePressArticle function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizePressArticleInputSchema = z.object({
  articleText: z
    .string()
    .describe('The full text content of the press article or interview.'),
});
export type SummarizePressArticleInput = z.infer<
  typeof SummarizePressArticleInputSchema
>;

const SummarizePressArticleOutputSchema = z.object({
  summary: z
    .string()
    .describe(
      'A concise, AI-generated summary of the press article, highlighting key takeaways.'
    ),
});
export type SummarizePressArticleOutput = z.infer<
  typeof SummarizePressArticleOutputSchema
>;

export async function summarizePressArticle(
  input: SummarizePressArticleInput
): Promise<SummarizePressArticleOutput> {
  return summarizePressArticleFlow(input);
}

const summarizePressArticlePrompt = ai.definePrompt({
  name: 'summarizePressArticlePrompt',
  input: {schema: SummarizePressArticleInputSchema},
  output: {schema: SummarizePressArticleOutputSchema},
  prompt: `You are an AI assistant specialized in summarizing press articles for media professionals.
Your goal is to provide a concise, factual summary of the provided text, focusing on key information and takeaways relevant to Kevin First's career and events.
The summary should be easy to read and understand quickly, typically no longer than 3-4 sentences.

Article:
---
{{{articleText}}}
---

Summary:`,
});

const summarizePressArticleFlow = ai.defineFlow(
  {
    name: 'summarizePressArticleFlow',
    inputSchema: SummarizePressArticleInputSchema,
    outputSchema: SummarizePressArticleOutputSchema,
  },
  async input => {
    const {output} = await summarizePressArticlePrompt(input);
    if (!output) {
      throw new Error('Failed to generate summary.');
    }
    return output;
  }
);
