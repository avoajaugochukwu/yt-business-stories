/**
 * API Route: Extract Pillars (Step 3)
 * POST /api/business/extract-pillars
 * Uses OpenAI GPT-4 to identify 3-5 core strategic themes from research
 */

import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { generateOpenAICompletion } from '@/lib/llm-clients/openai';
import { generatePillarsPrompt, BUSINESS_SYSTEM_PROMPT } from '@/lib/prompts/business-prompts';
import type { PillarInput, PillarOutput, Pillar, ApiError } from '@/lib/types/business';

// Request validation schema
const requestSchema = z.object({
  thesis: z.string().min(10, 'Thesis must be at least 10 characters'),
  dossier: z.string().min(50, 'Research dossier must be at least 50 characters'),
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

    const input: PillarInput = validationResult.data;

    // Check for API key
    if (!process.env.OPENAI_API_KEY) {
      const error: ApiError = {
        error: 'Configuration error',
        details: 'OpenAI API key not configured',
      };
      return NextResponse.json(error, { status: 500 });
    }

    // Extract pillars using OpenAI
    const prompt = generatePillarsPrompt(input);
    const completion = await generateOpenAICompletion({
      prompt,
      systemPrompt: BUSINESS_SYSTEM_PROMPT,
      temperature: 0.6,
      maxTokens: 2000,
    });

    // Parse JSON response
    let pillars: Pillar[];
    try {
      // Remove markdown code blocks if present
      const cleanedResponse = completion.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
      pillars = JSON.parse(cleanedResponse);

      // Validate pillars array
      if (!Array.isArray(pillars) || pillars.length < 3 || pillars.length > 5) {
        throw new Error('Expected 3-5 pillars');
      }

      // Validate pillar structure
      for (const pillar of pillars) {
        if (!pillar.title || !pillar.description) {
          throw new Error('Each pillar must have title and description');
        }
      }
    } catch (parseError) {
      console.error('Failed to parse pillars:', completion);
      const error: ApiError = {
        error: 'Failed to parse strategic pillars',
        details: parseError instanceof Error ? parseError.message : 'Invalid JSON format',
      };
      return NextResponse.json(error, { status: 500 });
    }

    const output: PillarOutput = { pillars };

    return NextResponse.json(output, { status: 200 });
  } catch (error) {
    console.error('Error in extract-pillars route:', error);

    const apiError: ApiError = {
      error: 'Failed to extract strategic pillars',
      details: error instanceof Error ? error.message : 'Unknown error occurred',
    };

    return NextResponse.json(apiError, { status: 500 });
  }
}
