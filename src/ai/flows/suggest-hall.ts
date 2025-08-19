// This file uses server-side code, marked by the `'use server'` directive.
'use server';

/**
 * @fileOverview AI-powered tool that suggests the most suitable halls based on event description and expected attendees.
 *
 * - suggestHall - A function that suggests halls based on event details and attendee count.
 * - SuggestHallInput - The input type for the suggestHall function.
 * - SuggestHallOutput - The return type for the suggestHall function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestHallInputSchema = z.object({
  eventDescription: z
    .string()
    .describe('A detailed description of the event to be held.'),
  expectedAttendees: z
    .number()
    .describe('The expected number of attendees for the event.'),
});
export type SuggestHallInput = z.infer<typeof SuggestHallInputSchema>;

const SuggestHallOutputSchema = z.object({
  suggestedHalls: z
    .array(z.string())
    .describe('An array of suggested hall names that are suitable for the event.'),
  reasoning: z
    .string()
    .describe('The AI reasoning behind the hall suggestions.'),
});
export type SuggestHallOutput = z.infer<typeof SuggestHallOutputSchema>;

export async function suggestHall(input: SuggestHallInput): Promise<SuggestHallOutput> {
  return suggestHallFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestHallPrompt',
  input: {schema: SuggestHallInputSchema},
  output: {schema: SuggestHallOutputSchema},
  prompt: `You are an AI assistant that suggests suitable halls for events based on their description and expected number of attendees.

  Given the following event description and expected number of attendees, suggest a list of hall names that would be most appropriate. Explain your reasoning for each suggestion.

  Event Description: {{{eventDescription}}}
  Expected Attendees: {{{expectedAttendees}}}

  Consider factors such as hall capacity, amenities, and suitability for the event type.

  Format your response as a JSON object with 'suggestedHalls' (an array of hall names) and 'reasoning' (a string explaining the suggestions).`,
});

const suggestHallFlow = ai.defineFlow(
  {
    name: 'suggestHallFlow',
    inputSchema: SuggestHallInputSchema,
    outputSchema: SuggestHallOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
