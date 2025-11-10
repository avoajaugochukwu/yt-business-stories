/**
 * API Route: Generate Thesis (Step 1)
 * POST /api/business/generate-thesis
 * Uses OpenAI GPT-4 to transform a business topic into a sharp thesis statement
 */

import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { generateOpenAICompletion } from '@/lib/llm-clients/openai';
import { generateThesisPrompt, BUSINESS_SYSTEM_PROMPT } from '@/lib/prompts/business-prompts';
import type { ThesisInput, ThesisOutput, ApiError } from '@/lib/types/business';

// Request validation schema
const requestSchema = z.object({
  businessTopic: z.string().min(3, 'Business topic must be at least 3 characters'),
  keyAngle: z.string().optional(),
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

    const input: ThesisInput = validationResult.data;

    // Check for API key
    if (!process.env.OPENAI_API_KEY) {
      const error: ApiError = {
        error: 'Configuration error',
        details: 'OpenAI API key not configured',
      };
      return NextResponse.json(error, { status: 500 });
    }

    // Generate thesis using OpenAI
    const prompt = generateThesisPrompt(input);
    const thesis = await generateOpenAICompletion({
      prompt,
      systemPrompt: BUSINESS_SYSTEM_PROMPT,
      temperature: 0.8, // Higher creativity for thesis formulation
      maxTokens: 500,
    });

    const output: ThesisOutput = { thesis };

    return NextResponse.json(output, { status: 200 });
  } catch (error) {
    console.error('Error in generate-thesis route:', error);

    const apiError: ApiError = {
      error: 'Failed to generate thesis',
      details: error instanceof Error ? error.message : 'Unknown error occurred',
    };

    return NextResponse.json(apiError, { status: 500 });
  }
}
