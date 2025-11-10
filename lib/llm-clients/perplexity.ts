/**
 * Perplexity Client Utility
 * Used for: Deep Research & Dossier Compilation (Step 2)
 * Note: Perplexity API is OpenAI-compatible, so we use the OpenAI SDK with custom base URL
 */

import OpenAI from 'openai';

const perplexity = new OpenAI({
  apiKey: process.env.PERPLEXITY_API_KEY,
  baseURL: 'https://api.perplexity.ai',
});

export interface PerplexitySearchOptions {
  prompt: string;
  systemPrompt?: string;
  model?: string;
  temperature?: number;
}

/**
 * Conduct research using Perplexity AI with web search capabilities
 */
export async function conductPerplexityResearch(
  options: PerplexitySearchOptions
): Promise<string> {
  const {
    prompt,
    systemPrompt,
    model = 'sonar-pro', // sonar-pro as specified in PRD for best research quality
    temperature = 0.2, // Lower temperature for factual research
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

    const response = await perplexity.chat.completions.create({
      model,
      messages,
      temperature,
      // Perplexity automatically includes web search results
    });

    const content = response.choices[0]?.message?.content;

    if (!content) {
      throw new Error('No content returned from Perplexity');
    }

    return content.trim();
  } catch (error) {
    console.error('Perplexity API Error:', error);
    throw new Error(
      `Perplexity API request failed: ${error instanceof Error ? error.message : 'Unknown error'}`
    );
  }
}
