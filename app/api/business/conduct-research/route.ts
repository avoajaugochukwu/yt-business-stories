/**
 * API Route: Conduct Research (Step 2)
 * POST /api/business/conduct-research
 * Uses Perplexity AI to conduct comprehensive web research with citations
 */

import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { conductPerplexityResearch } from '@/lib/llm-clients/perplexity';
import { generateResearchPrompt, BUSINESS_SYSTEM_PROMPT } from '@/lib/prompts/business-prompts';
import type { ResearchInput, ResearchOutput, ApiError } from '@/lib/types/business';

// Request validation schema
const requestSchema = z.object({
  businessTopic: z.string().min(3, 'Business topic must be at least 3 characters'),
  thesis: z.string().min(10, 'Thesis must be at least 10 characters'),
});

export async function POST(request: NextRequest) {
  try {
    // Parse and validate request body
    const body = await request.json();
    const validationResult = requestSchema.safeParse(body);

    if (!validationResult.success) {
      const error: ApiError = {
        error: 'Invalid request data',
        details: validationResult.error.issues.map((e) => e.message).join(', '),
      };
      return NextResponse.json(error, { status: 400 });
    }

    const input: ResearchInput = validationResult.data;

    // Check for API key
    if (!process.env.PERPLEXITY_API_KEY) {
      const error: ApiError = {
        error: 'Configuration error',
        details: 'Perplexity API key not configured',
      };
      return NextResponse.json(error, { status: 500 });
    }

    // Conduct research using Perplexity
    const prompt = generateResearchPrompt(input);
    const dossier = await conductPerplexityResearch({
      prompt,
      systemPrompt: BUSINESS_SYSTEM_PROMPT,
      temperature: 0.2, // Lower temperature for factual accuracy
    });

    const output: ResearchOutput = {
      dossier,
      // Note: Perplexity includes inline citations in the dossier text
      // Future enhancement: Parse citations into separate array
    };

    return NextResponse.json(output, { status: 200 });
  } catch (error) {
    console.error('Error in conduct-research route:', error);

    const apiError: ApiError = {
      error: 'Failed to conduct research',
      details: error instanceof Error ? error.message : 'Unknown error occurred',
    };

    return NextResponse.json(apiError, { status: 500 });
  }
}
