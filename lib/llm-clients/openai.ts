/**
 * OpenAI Client Utility
 * Used for: Thesis Formulation, Pillar Extraction, Narrative Structuring
 */

import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export interface OpenAICompletionOptions {
  prompt: string;
  systemPrompt?: string;
  model?: string;
  temperature?: number;
  maxTokens?: number;
}

/**
 * Generate a completion using OpenAI GPT-4
 */
export async function generateOpenAICompletion(
  options: OpenAICompletionOptions
): Promise<string> {
  const {
    prompt,
    systemPrompt,
    model = 'gpt-4o', // Default to GPT-4o as specified in PRD
    temperature = 0.7,
    maxTokens = 4000,
  } = options;

  try {
    const messages: Array<{ role: 'system' | 'user'; content: string }> = [];

    if (systemPrompt) {
      messages.push({
        role: 'system',
        content: systemPrompt,
      });
    }

    messages.push({
      role: 'user',
      content: prompt,
    });

    const response = await openai.chat.completions.create({
      model,
      messages,
      temperature,
      max_tokens: maxTokens,
    });

    const content = response.choices[0]?.message?.content;

    if (!content) {
      throw new Error('No content returned from OpenAI');
    }

    return content.trim();
  } catch (error) {
    console.error('OpenAI API Error:', error);
    throw new Error(
      `OpenAI API request failed: ${error instanceof Error ? error.message : 'Unknown error'}`
    );
  }
}
