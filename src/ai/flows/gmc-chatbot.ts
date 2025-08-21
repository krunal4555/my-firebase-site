'use server';
/**
 * @fileOverview A chatbot for answering questions about GMC services.
 *
 * - gmcChatbot - A function that handles chatbot conversations.
 */

import {ai} from '@/ai/genkit';
import {generate} from 'genkit/generate';
import {z} from 'genkit/zod';

export async function gmcChatbot(query: string): Promise<string> {
  return gmcChatbotFlow(query);
}

const gmcChatbotFlow = ai.defineFlow(
  {
    name: 'gmcChatbotFlow',
    inputSchema: z.string(),
    outputSchema: z.string(),
  },
  async (query) => {
    const {output} = await generate({
      model: 'googleai/gemini-2.0-flash',
      prompt: `You are an AI assistant for the Gandhinagar Municipal Corporation (GMC). Your role is to provide helpful and accurate information about GMC's services.

      You can understand and respond in English, Gujarati, and Hindi. Please respond in the same language as the user's query.

      Answer the user's query based on publicly available information about GMC services. Be friendly, concise, and professional.

      User Query: ${query}`,
    });
    return output!;
  }
);
