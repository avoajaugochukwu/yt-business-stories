/**
 * Anthropic Client Utility
 * Used for: Final Script Generation (Step 5)
 */

import Anthropic from '@anthropic-ai/sdk';

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

export interface AnthropicCompletionOptions {
  prompt: string;
  systemPrompt?: string;
  model?: string;
  temperature?: number;
  maxTokens?: number;
}

/**
 * Generate a completion using Anthropic Claude
 */
export async function generateAnthropicCompletion(
  options: AnthropicCompletionOptions
): Promise<string> {
  const {
    prompt,
    systemPrompt,
    model = 'claude-sonnet-4-5-20250929', // Claude Sonnet 4.5 (latest version)
    temperature = 0.7,
    maxTokens = 8000, // Higher token limit for long-form script generation
  } = options;

  try {
    const createOptions: {
      model: string;
      max_tokens: number;
      temperature: number;
      messages: Array<{ role: 'user'; content: string }>;
      system?: string;
    } = {
      model,
      max_tokens: maxTokens,
      temperature,
      messages: [
        {
          role: 'user',
          content: prompt,
        },
      ],
    };

    if (systemPrompt) {
      createOptions.system = systemPrompt;
    }

    const response = await anthropic.messages.create(createOptions);

    const content = response.content[0];

    if (content.type !== 'text') {
      throw new Error('Unexpected response type from Anthropic');
    }

    return content.text.trim();
  } catch (error) {
    console.error('Anthropic API Error:', error);
    throw new Error(
      `Anthropic API request failed: ${error instanceof Error ? error.message : 'Unknown error'}`
    );
  }
}
