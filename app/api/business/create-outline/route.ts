/**
 * API Route: Create Outline (Step 4)
 * POST /api/business/create-outline
 * Uses OpenAI GPT-4 to build evidence-based narrative outline
 */

import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { generateOpenAICompletion } from '@/lib/llm-clients/openai';
import { generateOutlinePrompt, BUSINESS_SYSTEM_PROMPT } from '@/lib/prompts/business-prompts';
import type { OutlineInput, OutlineOutput, OutlineModule, Pillar, ApiError } from '@/lib/types/business';

// Request validation schema
const pillarSchema = z.object({
  title: z.string(),
  description: z.string(),
});

const requestSchema = z.object({
  thesis: z.string().min(10, 'Thesis must be at least 10 characters'),
  pillars: z.array(pillarSchema).min(3).max(5),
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

    const input: OutlineInput = validationResult.data;

    // Check for API key
    if (!process.env.OPENAI_API_KEY) {
      const error: ApiError = {
        error: 'Configuration error',
        details: 'OpenAI API key not configured',
      };
      return NextResponse.json(error, { status: 500 });
    }

    // Create outline using OpenAI
    const prompt = generateOutlinePrompt(input);
    const completion = await generateOpenAICompletion({
      prompt,
      systemPrompt: BUSINESS_SYSTEM_PROMPT,
      temperature: 0.6,
      maxTokens: 3000,
    });

    // Parse JSON response
    let outline: OutlineModule[];
    try {
      // Remove markdown code blocks if present
      const cleanedResponse = completion.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
      outline = JSON.parse(cleanedResponse);

      // Validate outline array
      if (!Array.isArray(outline) || outline.length !== input.pillars.length) {
        throw new Error(`Expected ${input.pillars.length} outline modules`);
      }

      // Validate outline module structure
      for (const module of outline) {
        if (!module.pillar || !module.proof || !Array.isArray(module.proof) || !module.impact) {
          throw new Error('Each module must have pillar, proof array, and impact');
        }
        if (module.proof.length < 2 || module.proof.length > 3) {
          throw new Error('Each module must have 2-3 proof points');
        }
      }
    } catch (parseError) {
      console.error('Failed to parse outline:', completion);
      const error: ApiError = {
        error: 'Failed to parse narrative outline',
        details: parseError instanceof Error ? parseError.message : 'Invalid JSON format',
      };
      return NextResponse.json(error, { status: 500 });
    }

    const output: OutlineOutput = { outline };

    return NextResponse.json(output, { status: 200 });
  } catch (error) {
    console.error('Error in create-outline route:', error);

    const apiError: ApiError = {
      error: 'Failed to create narrative outline',
      details: error instanceof Error ? error.message : 'Unknown error occurred',
    };

    return NextResponse.json(apiError, { status: 500 });
  }
}
