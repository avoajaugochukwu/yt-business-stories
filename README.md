# AI-Powered Business Story Scripting Engine

Transform business topics into well-researched, narratively compelling video scripts using a 5-step AI-powered workflow.

## Overview

This Next.js application automates the creation of high-quality business case study video scripts that would normally take days of research and synthesis. The system follows a "Truth-First" approach, deriving every strategic claim from verifiable research.

**Target Users**: YouTube documentary creators, business content creators, educators, and marketing professionals.

## Features

### 5-Step Scripting Workflow

1. **Thesis Formulation** - Transform broad topics into sharp thesis statements (OpenAI GPT-4)
2. **Deep Research & Dossier Compilation** - Web-based fact gathering with citations (Perplexity AI)
3. **Strategic Pillar Extraction** - Identify 3-5 core strategic themes from research (OpenAI GPT-4)
4. **Narrative Structuring** - Build evidence-based outline with Pillar → Proof → Impact hierarchy (OpenAI GPT-4)
5. **Script Generation** - Transform outline into polished, engaging prose (Claude 3.5 Sonnet)

### Key Capabilities

- Comprehensive web research with source citations
- Evidence-based narrative construction
- Export scripts as text files
- Copy to clipboard functionality
- Real-time progress tracking
- Error handling and validation

## Technology Stack

- **Framework**: Next.js 16 (App Router)
- **React**: 19.2.0
- **TypeScript**: 5.x
- **Styling**: Tailwind CSS 4.x
- **AI Models**:
  - OpenAI GPT-4o (thesis, pillars, outline)
  - Perplexity AI sonar-pro (research)
  - Anthropic Claude 3.5 Sonnet (final script)

## Getting Started

### Prerequisites

- Node.js 18.x or higher
- npm or yarn
- API keys for:
  - OpenAI
  - Perplexity AI
  - Anthropic

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd business-stories
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   ```bash
   cp .env.example .env.local
   ```

4. Edit `.env.local` and add your API keys:
   ```
   OPENAI_API_KEY=sk-...
   PERPLEXITY_API_KEY=pplx-...
   ANTHROPIC_API_KEY=sk-ant-...
   ```

### Running the Application

#### Development Mode

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

#### Production Build

```bash
npm run build
npm start
```

### Usage

1. Navigate to the home page and click "Get Started"
2. Enter a business topic (e.g., "Red Bull's marketing strategy")
3. Optionally provide a key angle (e.g., "How did they become a media company?")
4. Click "Generate Script" and wait for the 5-step workflow to complete
5. Review the thesis, research, pillars, outline, and final script
6. Copy or download the final script

## Project Structure

```
business-stories/
├── app/
│   ├── api/business/              # API routes for 5-step workflow
│   │   ├── generate-thesis/       # Step 1: Thesis generation
│   │   ├── conduct-research/      # Step 2: Research
│   │   ├── extract-pillars/       # Step 3: Pillar extraction
│   │   ├── create-outline/        # Step 4: Outline creation
│   │   └── final-script/          # Step 5: Script generation
│   ├── business-scripting/        # Main UI page
│   │   └── page.tsx
│   ├── layout.tsx                 # Root layout
│   ├── page.tsx                   # Home page
│   └── globals.css                # Global styles
├── lib/
│   ├── llm-clients/               # LLM client utilities
│   │   ├── openai.ts
│   │   ├── perplexity.ts
│   │   └── anthropic.ts
│   ├── prompts/                   # AI prompts for each step
│   │   └── business-prompts.ts
│   └── types/                     # TypeScript type definitions
│       └── business.ts
├── public/                        # Static assets
├── .env.example                   # Environment variables template
├── CLAUDE.md                      # Claude Code guidance
├── scripting-prd.md               # Product Requirements Document
├── next.config.ts                 # Next.js configuration
├── tsconfig.json                  # TypeScript configuration
├── tailwind.config.ts             # Tailwind CSS configuration
└── package.json                   # Dependencies
```

## API Endpoints

- `POST /api/business/generate-thesis` - Generate thesis statement
- `POST /api/business/conduct-research` - Conduct research
- `POST /api/business/extract-pillars` - Extract strategic pillars
- `POST /api/business/create-outline` - Create narrative outline
- `POST /api/business/final-script` - Generate final script

See the [PRD](./scripting-prd.md) for detailed API specifications.

## Development

### Linting

```bash
npm run lint
```

### Type Checking

TypeScript type checking is automatically run during the build process.

## Limitations

- Session-based only (no database or user accounts)
- No visualization or media generation
- No scene breakdown functionality
- API rate limits apply based on your LLM provider plans

## Future Enhancements

- UI for fact-checking with source links
- Multiple output formats (JSON, Markdown, etc.)
- Customizable script length and tone
- Support for additional research sources
- Collaborative editing features

## Documentation

- [Product Requirements Document](./scripting-prd.md) - Detailed specification
- [Claude Code Guidance](./CLAUDE.md) - Development guidelines

## License

[Your License Here]

## Support

For issues, questions, or contributions, please open an issue on the repository.
