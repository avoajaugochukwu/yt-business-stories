/**
 * API Route: Generate Final Script (Step 5)
 * POST /api/business/final-script
 * Uses Anthropic Claude 3.5 Sonnet to transform outline into polished prose
 */

import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { generateAnthropicCompletion } from '@/lib/llm-clients/anthropic';
import { generateScriptPrompt, BUSINESS_SYSTEM_PROMPT } from '@/lib/prompts/business-prompts';
import type { ScriptInput, ScriptOutput, OutlineModule, ApiError } from '@/lib/types/business';

// Request validation schema
const proofPointSchema = z.object({
  fact: z.string(),
  context: z.string().optional(),
});

const outlineModuleSchema = z.object({
  pillar: z.string(),
  proof: z.array(proofPointSchema).min(2).max(3),
  impact: z.string(),
});

const requestSchema = z.object({
  thesis: z.string().min(10, 'Thesis must be at least 10 characters'),
  outline: z.array(outlineModuleSchema).min(3).max(5),
  targetWordCount: z.number().optional(),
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

    const input: ScriptInput = validationResult.data;

    // Check for API key
    if (!process.env.ANTHROPIC_API_KEY) {
      const error: ApiError = {
        error: 'Configuration error',
        details: 'Anthropic API key not configured',
      };
      return NextResponse.json(error, { status: 500 });
    }

    // Generate script using Claude
    const prompt = generateScriptPrompt(input);
    const script = await generateAnthropicCompletion({
      prompt,
      systemPrompt: BUSINESS_SYSTEM_PROMPT,
      temperature: 0.7,
      maxTokens: 8000, // Allow for longer scripts
    });

    // Calculate word count
    const wordCount = script.split(/\s+/).filter(word => word.length > 0).length;

    const output: ScriptOutput = {
      script,
      wordCount,
    };

    return NextResponse.json(output, { status: 200 });
  } catch (error) {
    console.error('Error in final-script route:', error);

    const apiError: ApiError = {
      error: 'Failed to generate final script',
      details: error instanceof Error ? error.message : 'Unknown error occurred',
    };

    return NextResponse.json(apiError, { status: 500 });
  }
}
