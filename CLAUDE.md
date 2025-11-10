# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is an **AI-Powered Business Story Scripting Engine** - a Next.js application designed to transform business topics into well-researched, narratively structured video scripts. The system follows a "Truth-First" approach, deriving every strategic claim from verifiable research.

**Purpose**: Automate the creation of high-quality business case study video scripts (e.g., "Red Bull's marketing strategy") that would normally take days of research and synthesis.

**Target Users**: YouTube documentary creators, business content creators, educators, and marketing professionals.

## Technology Stack

- **Framework**: Next.js 16 (App Router)
- **React**: 19.2.0
- **TypeScript**: 5.x
- **Styling**: Tailwind CSS 4.x
- **Fonts**: Geist Sans & Geist Mono (via next/font)

## Development Commands

```bash
# Install dependencies
npm install

# Run development server (http://localhost:3000)
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linter
npm run lint
```

## Core Architecture

### 5-Step Scripting Workflow

The application implements a research-first, multi-LLM pipeline documented in `scripting-prd.md`:

1. **Thesis Formulation** - Transform broad topics into sharp thesis statements (uses OpenAI GPT-4)
2. **Deep Research & Dossier Compilation** - Web-based fact gathering with citations (uses Perplexity AI)
3. **Strategic Pillar Extraction** - Identify 3-5 core strategic themes from research (uses OpenAI GPT-4)
4. **Narrative Structuring** - Build evidence-based outline with Pillar → Proof → Impact hierarchy (uses OpenAI GPT-4)
5. **Script Generation** - Transform outline into polished, engaging prose (uses Claude 3.5)

### Planned API Structure

The PRD specifies a backend API architecture (not yet implemented) at:
- `/api/business/generate-thesis`
- `/api/business/conduct-research`
- `/api/business/extract-pillars`
- `/api/business/create-outline`
- `/api/business/final-script`

### Planned Code Organization

Per the PRD, when implementing:
- **Prompts**: Store in `lib/prompts/business-prompts.ts`
- **API Routes**: Create under `app/api/business/`
- **LLM Clients**: Reuse Perplexity client pattern from planned `/app/api/research/augmented/route.ts`
- **Frontend**: Either new `/business-scripting` page or mode toggle on existing `/scripting` page

## Key Configuration

- **Path Aliases**: `@/*` maps to repository root (tsconfig.json)
- **TypeScript**: Strict mode enabled, target ES2017
- **Module Resolution**: Uses "bundler" strategy
- **JSX Runtime**: React 19's automatic JSX transform
- **Environment Variables**: Stored in `.env.local` (gitignored)

## Important Context

- This is a **session-based tool** - no database or user accounts
- **Out of scope** for current version: visualization, media generation, scene breakdown, fact-checking UI
- The application emphasizes **factual accuracy** - all claims must be verifiable and research-backed
- Currently bootstrapped from `create-next-app` - core business logic not yet implemented
