'use server';
/**
 * @fileOverview A chatbot for answering questions about GMC services.
 *
 * - gmcChatbot - A function that handles chatbot conversations.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

export async function gmcChatbot(query: string): Promise<string> {
  return gmcChatbotFlow(query);
}

const prompt = ai.definePrompt({
  name: 'gmcChatbotPrompt',
  input: {schema: z.string()},
  output: {schema: z.string()},
  prompt: `You are an AI assistant for the Gandhinagar Municipal Corporation (GMC). Your role is to provide helpful and accurate information about GMC's services.

  Answer the user's query based on publicly available information about GMC services. Be friendly, concise, and professional.

  User Query: {{{input}}}`,
});

const gmcChatbotFlow = ai.defineFlow(
  {
    name: 'gmcChatbotFlow',
    inputSchema: z.string(),
    outputSchema: z.string(),
  },
  async (query) => {
    const {output} = await prompt(query);
    return output!;
  }
);
