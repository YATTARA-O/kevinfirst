'use server';
/**
 * @fileOverview An AI assistant for drafting professional press releases.
 *
 * - draftPressRelease - A function that handles the press release drafting process.
 * - DraftPressReleaseInput - The input type for the draftPressRelease function.
 * - DraftPressReleaseOutput - The return type for the draftPressRelease function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const DraftPressReleaseInputSchema = z.object({
  eventName: z.string().describe('The name of the event or announcement.'),
  eventDate: z.string().describe('The date of the event or announcement (e.g., "15 Septembre 2026").'),
  eventLocation: z.string().describe('The location of the event or announcement (e.g., "Paris, France").'),
  description: z.string().describe('A brief description of the event or announcement.'),
  targetAudience: z.string().describe('The intended audience for the press release (e.g., "Media outlets, cultural institutions, potential sponsors").'),
  keyMessages: z.array(z.string()).describe('Key messages or highlights to include in the press release.'),
});
export type DraftPressReleaseInput = z.infer<typeof DraftPressReleaseInputSchema>;

const DraftPressReleaseOutputSchema = z.object({
  pressRelease: z.string().describe('The drafted professional press release.'),
});
export type DraftPressReleaseOutput = z.infer<typeof DraftPressReleaseOutputSchema>;

export async function draftPressRelease(input: DraftPressReleaseInput): Promise<DraftPressReleaseOutput> {
  return draftPressReleaseFlow(input);
}

const prompt = ai.definePrompt({
  name: 'draftPressReleasePrompt',
  input: {schema: DraftPressReleaseInputSchema},
  output: {schema: DraftPressReleaseOutputSchema},
  prompt: `You are a professional Public Relations assistant for Kevin First, an international Master of Ceremony. Your task is to draft a compelling and professional press release based on the provided event details. The tone should be high-end, institutional, and engaging, suitable for international media and cultural partners. Always refer to Kevin First in the third person.

**Event Details:**
*   Event Name: {{{eventName}}}
*   Date: {{{eventDate}}}
*   Location: {{{eventLocation}}}
*   Description: {{{description}}}
*   Target Audience: {{{targetAudience}}}
*   Key Messages to Convey:
    {{#each keyMessages}}- {{{this}}}
    {{/each}}

Please structure the press release with:
1.  **FOR IMMEDIATE RELEASE**
2.  **Headline:** A strong, attention-grabbing headline.
3.  **Dateline:** [CITY, COUNTRY] – [DATE]
4.  **Introduction:** Introduce Kevin First and the event/announcement.
5.  **Body Paragraphs:** Elaborate on the event, its significance, Kevin First's role, and key messages. Focus on prestige, cultural impact, and international relevance. Integrate information about Kevin First's expertise.
6.  **Quotes:** Include a placeholder for a compelling quote from Kevin First or an event organizer that adds value and personal insight.
7.  **About Kevin First:** A brief paragraph about Kevin First's background, achievements, and vision.
8.  **Media Contact:** Placeholder for media contact information.
9.  **###** (End mark)

Ensure clarity, conciseness, and a polished, formal style. Avoid overly promotional language and maintain an institutional tone.`,
});

const draftPressReleaseFlow = ai.defineFlow(
  {
    name: 'draftPressReleaseFlow',
    inputSchema: DraftPressReleaseInputSchema,
    outputSchema: DraftPressReleaseOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
