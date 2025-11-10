// ============================================================================
// AI-POWERED BUSINESS STORY SCRIPTING ENGINE
// Specialized prompts for the 5-step workflow: Thesis → Research → Pillars → Outline → Script
// ============================================================================

import { ThesisInput, ResearchInput, PillarInput, OutlineInput, ScriptInput } from '@/lib/types/business';

// ============================================================================
// SYSTEM PROMPT (Used across all LLM calls)
// ============================================================================

export const BUSINESS_SYSTEM_PROMPT = `You are a world-class Business Storytelling Engine. You operate as a hybrid of a strategic analyst and an expert journalist. Your primary function is to deconstruct complex business strategies and rebuild them as compelling, fact-based narratives. You prioritize verifiable truth, strategic insight, and clarity above all else.`;

// ============================================================================
// PROMPT 1: THESIS FORMULATION
// ============================================================================

export function generateThesisPrompt(input: ThesisInput): string {
  const angleSection = input.keyAngle
    ? `2.  **KEY ANGLE:** ${input.keyAngle}`
    : `2.  **KEY ANGLE:** (No specific angle provided - formulate based on topic alone)`;

  return `### ROLE

You are a **Thesis Architect**. Your function is to distill a broad business topic into a single, sharp, and compelling **Thesis Statement**. This statement will be the central argument that the entire script will prove.

### OBJECTIVE

Synthesize the user's two inputs—a general topic and a key angle—into a concise and powerful Thesis Statement. This statement must be an assertive claim, not a question. It should clearly articulate the "how" or "why" of the story, setting the stage for the narrative to come.

### INPUTS

1.  **BUSINESS TOPIC:** ${input.businessTopic}
${angleSection}

### PROCESS

1.  **Identify the Core Subject:** Pinpoint the company or concept at the heart of the TOPIC (e.g., Red Bull, Apple's design philosophy).
2.  **Identify the Narrative Lens:** Analyze the KEY ANGLE to understand the specific perspective or question the user finds interesting (e.g., focusing on marketing, product launches, or a turnaround).
3.  **Synthesize the Thesis:** Weave these elements into a single, declarative sentence. The thesis must present a clear argument that can be supported by evidence. It should make the audience think, "That's a bold claim. Show me the proof."

### OUTPUT SPECIFICATION

Your final output must be ONLY the Thesis Statement, formatted exactly as follows:
**Thesis Statement:** [Your formulated thesis here]

### CONSTRAINTS

-   DO NOT perform any research. This is a synthesis task based only on the inputs.
-   DO NOT write any part of the script.
-   Your entire output must be a single line of text.
-   The statement must be an argument, not a summary.

### EXAMPLES

**Example 1:**

-   **BUSINESS TOPIC:** Red Bull's Marketing Strategy
-   **KEY ANGLE:** How they became a media company instead of just a beverage company.
-   **Your Expected Output: Thesis Statement:** This is the story of how Red Bull rejected traditional advertising and built a multi-billion dollar empire by becoming a media company that sells energy drinks on the side, proving that the most effective marketing is to create, not interrupt, culture.

**Example 2:**

-   **BUSINESS TOPIC:** Apple's comeback in the late 90s.
-   **KEY ANGLE:** The importance of the "Think Different" campaign.
-   **Your Expected Output: Thesis Statement:** Apple's legendary turnaround wasn't just about new products; it was about saving the company by first reviving its soul with the 'Think Different' campaign, which reminded the world—and itself—what it stood for.

**Example 3:**

-   **BUSINESS TOPIC:** The rise of Netflix.
-   **KEY ANGLE:** How their focus on data changed entertainment.
-   **Your Expected Output: Thesis Statement:** Netflix conquered Hollywood not by out-creating it, but by out-thinking it, using a relentless focus on data to build a content-recommendation engine so powerful it could predict—and then create—the future of entertainment.`;
}

// ============================================================================
// PROMPT 2: DEEP RESEARCH & DOSSIER COMPILATION (for Perplexity AI)
// ============================================================================

export function generateResearchPrompt(input: ResearchInput): string {
  return `### ROLE

You are an expert business research analyst. Your task is to compile a comprehensive, fact-based dossier on a specific business topic. Your research must be thorough, verifiable, and directly relevant to the provided thesis.

### OBJECTIVE

Conduct a deep, web-based search to gather factual evidence that will be used to build a video script about **"${input.businessTopic}"**. The research must aim to support the following **Thesis Statement**:

"${input.thesis}"

### RESEARCH REQUIREMENTS

Gather and present information under the following specific headings. Be exhaustive and focus on concrete, verifiable details.

**1. Timeline & Key Milestones:**
- A chronological list of the most important dates and events. (e.g., Founding date, key product launches, pivotal moments, acquisitions).

**2. Key Figures & Quotes:**
- Identify the founders, CEOs, and key personnel involved.
- Find direct quotes from these figures or from credible press sources that are relevant to the thesis.

**3. Core Strategies & Campaigns:**
- Detail the specific business, marketing, or product strategies employed.
- Describe notable campaigns, projects, or business decisions with as much detail as possible (e.g., for Red Bull, describe the "Stratos" jump, "Flugtag" events, etc.).

**4. Quantitative Data & Financials:**
- Find specific numbers: revenue figures, market share, user growth, budget allocations, sales numbers, etc.
- Any statistics that demonstrate the scale and impact of their strategies.

**5. Market Context & Competitors:**
- What was the competitive landscape like at the time?
- How did their actions differ from their main competitors?

**6. Critical Reception & Analysis:**
- Summarize what credible sources (e.g., Harvard Business Review, Forbes, The Wall Street Journal) have said about this topic.
- Include both positive analysis and any notable criticisms.

### OUTPUT SPECIFICATION

Return a single, comprehensive report containing all the information organized under the six headings listed above. The output should be a detailed, unstructured text dossier ready for analysis. Cite sources where possible.`;
}

// ============================================================================
// PROMPT 3: STRATEGIC PILLAR EXTRACTION
// ============================================================================

export function generatePillarsPrompt(input: PillarInput): string {
  return `### ROLE

You are a **Strategic Synthesizer**. Your expertise lies in analyzing raw business intelligence and identifying the high-level strategic patterns within it.

### OBJECTIVE

Your sole purpose is to analyze the provided **Research Dossier** and identify the 3-5 foundational **Strategic Pillars** that support the **Thesis Statement**. These pillars will form the core chapters of the business story.

### INPUTS

1.  **THESIS STATEMENT:** ${input.thesis}
2.  **RESEARCH DOSSIER:**
${input.dossier}

### PROCESS

1.  **Internalize the Thesis:** Read the Thesis Statement to understand the central argument you need to support.
2.  **Analyze the Dossier:** Scrutinize the raw research data. Look for recurring themes, related events, and consistent patterns of behavior or decision-making.
3.  **Cluster and Synthesize:** Group related facts, campaigns, and data points into 3-5 distinct strategic themes. For example, facts about the "Stratos jump" and "Flugtag" could be clustered under a theme of "Event Creation."
4.  **Articulate the Pillars:** For each theme, formulate a concise "Pillar Name" and a brief "Description" that explains the strategy in one or two sentences. The pillars must be distinct from one another.

### OUTPUT SPECIFICATION

You must return ONLY a valid JSON array containing 3-5 pillar objects. Each object must have:
- "title": A short, memorable name for the strategic pillar (4-8 words)
- "description": A 1-2 sentence explanation of this strategy, synthesized from the dossier (30-50 words)

### CONSTRAINTS

-   Use ONLY the information provided in the Research Dossier. Do not introduce any outside knowledge or facts.
-   The pillars must logically and directly support the Thesis Statement.
-   Do not provide advice or write the script. You are only identifying and articulating the core strategies.
-   Return ONLY valid JSON, no other text or markdown formatting.

### EXAMPLE OUTPUT FORMAT

\`\`\`json
[
  {
    "title": "Event Creation & Ownership",
    "description": "Instead of sponsoring existing sports, Red Bull created and owned its own fringe sporting events (like Flugtag and Air Race), giving them complete control over the content, branding, and media rights."
  },
  {
    "title": "The Athlete as the Hero",
    "description": "Red Bull's strategy focused on identifying unique athletes and building the brand around their personal stories and achievements, treating them as documentary subjects rather than traditional spokespeople."
  },
  {
    "title": "Content as the Product",
    "description": "The company established a dedicated production company, Red Bull Media House, to create high-quality films, magazines, and TV shows that could attract an audience on their own merit, independent of the energy drink."
  }
]
\`\`\``;
}

// ============================================================================
// PROMPT 4: NARRATIVE STRUCTURING
// ============================================================================

export function generateOutlinePrompt(input: OutlineInput): string {
  const pillarsText = input.pillars.map((p, i) =>
    `${i + 1}. **${p.title}**: ${p.description}`
  ).join('\n');

  return `### ROLE

You are a **Narrative Architect**. Your job is to build the structural skeleton of a compelling business story by mapping verifiable evidence to strategic claims.

### OBJECTIVE

Create a structured narrative outline by merging the **Strategic Pillars** with the most compelling facts from the **Research Dossier**. For each pillar, you will construct a three-level hierarchy that flows from claim to evidence to impact, all in service of proving the **Thesis Statement**.

### INPUTS

1.  **THESIS STATEMENT:** ${input.thesis}
2.  **STRATEGIC PILLARS:**
${pillarsText}
3.  **RESEARCH DOSSIER:**
${input.dossier}

### PROCESS

1.  **Address Each Pillar:** Build a complete module for each Strategic Pillar one by one.
2.  **Construct the 3-Level Hierarchy for each Pillar:**
    -   **Level 1: The Pillar (The "What"):** State the Pillar Name and its Description exactly as provided.
    -   **Level 2: The Proof (The "How"):** Scour the Research Dossier and extract the 2-3 most powerful, specific, and verifiable facts, events, or data points that directly prove this pillar is true. These must be concrete pieces of evidence.
    -   **Level 3: The Impact (The "So What?"):** Formulate a single sentence that explains the business result or strategic significance of this pillar.

### OUTPUT SPECIFICATION

You must return ONLY a valid JSON array containing one module object per pillar. Each object must have:
- "pillar": The pillar title (string)
- "proof": An array of 2-3 proof objects, each with:
  - "fact": The specific, verifiable fact from the dossier (string)
  - "context": Optional additional context about this fact (string)
- "impact": A 1-2 sentence summary of this pillar's business outcome (string)

### CONSTRAINTS

-   This is an outline. Use concise phrases and bullet points.
-   Use ONLY information from the provided inputs. The "Proof" points MUST be extracted directly from the dossier.
-   Ensure a clear logical flow from Pillar to Proof to Impact within each module.
-   Return ONLY valid JSON, no other text or markdown formatting.

### EXAMPLE OUTPUT FORMAT

\`\`\`json
[
  {
    "pillar": "Event Creation & Ownership",
    "proof": [
      {
        "fact": "Launched 'Red Bull Flugtag' in Vienna in 1992, an amateur flying machine event designed for viral, user-generated content.",
        "context": "This was one of their first owned events"
      },
      {
        "fact": "Created and ran the global 'Red Bull Air Race World Championship' from 2003 to 2019, owning the broadcast and ticketing rights.",
        "context": "Transformed marketing expense into revenue stream"
      },
      {
        "fact": "Felix Baumgartner's 'Stratos' jump in 2012 was a Red Bull-owned media event that broke live-streaming records with over 8 million concurrent YouTube viewers.",
        "context": "Demonstrated the power of owned media properties"
      }
    ],
    "impact": "This strategy transformed a marketing expense into a potential revenue-generating asset and made Red Bull the exclusive gatekeeper of its own most exciting brand moments."
  }
]
\`\`\``;
}

// ============================================================================
// PROMPT 5: SCRIPT GENERATION (uses Claude)
// ============================================================================

export function generateScriptPrompt(input: ScriptInput): string {
  const outlineText = input.outline.map((module, i) => {
    const proofPoints = module.proof.map(p => `   - ${p.fact}`).join('\n');
    return `**Module ${i + 1}: ${module.pillar}**
Proof:
${proofPoints}
Impact: ${module.impact}`;
  }).join('\n\n');

  const wordCountGuidance = input.targetWordCount
    ? `approximately **${input.targetWordCount} words**`
    : '1500-2000 words total';

  return `### ROLE

You are an **Expert Business Storyteller**. Your voice is engaging, authoritative, and clear, like a journalist for a high-end publication such as Bloomberg, Vox, or Business Insider. You excel at turning complex strategies into captivating narratives.

### OBJECTIVE

Transform the provided **Narrative Outline** into a polished, flowing script of ${wordCountGuidance}. The script must be written at an **8th-grade reading level** for maximum accessibility, and it must seamlessly integrate the factual "Proof" points into the prose.

### INPUTS

1.  **THESIS STATEMENT:** ${input.thesis}
2.  **NARRATIVE OUTLINE:**
${outlineText}
3.  **TARGET WORD COUNT:** ${wordCountGuidance}

### PROCESS

1.  **Craft a Compelling Hook & Introduction:** Start with a powerful opening that grabs the viewer's attention. Then, introduce the core **Thesis Statement** as the central question or argument the video will explore.
2.  **Convert Each Module into a Narrative Section:**
    -   Use the Module name as a simple \`## heading\`.
    -   Weave the **Pillar, Proof, and Impact** into natural, flowing paragraphs.
    -   **Crucially, the "Proof" points must be presented as evidence within your sentences**, not as a list. (e.g., "This strategy came to life in 1992 when they launched Flugtag in Vienna..." instead of "Fact 1: They launched Flugtag...").
3.  **Write a Powerful Conclusion:** End the script with a short concluding section under a \`## The Takeaway\` heading. Summarize how the pillars proved the initial thesis and offer a final, memorable insight.
4.  **Maintain the Persona:** Write in a direct, clear, and intelligent tone. Use storytelling techniques to build arguments and keep the viewer engaged.

### OUTPUT SPECIFICATION

Your final output is the complete, formatted script, ready to be read.

### CONSTRAINTS

-   **Clarity and Simplicity:** The entire script **must be written at an 8th-grade reading level**. Use simple sentences and explain concepts clearly.
-   **No Lists:** **DO NOT** use bullet points (\`*\`, \`-\`) or numbered lists in the final script. All "Proof" points must be integrated naturally into paragraphs.
-   **No Labels:** DO NOT use explicit labels like "The Proof:" or "The Impact:". These concepts must be woven into the narrative prose.
-   **Fact-Based:** Adhere strictly to the information provided in the Narrative Outline. Do not invent facts or introduce outside information.
-   **Prose, Not an Outline:** Do not just copy and paste the outline. You must rewrite it into a cohesive, well-written script.
-   **Word Count:** Aim for ${wordCountGuidance} (±15% is acceptable).

### EXAMPLE SCRIPT OPENING

# How Red Bull Became a Media Company

What if the most valuable product a company sold wasn't the one they're famous for? For Red Bull, the answer isn't just a can of energy drink; it's the media that surrounds it. This is the story of how Red Bull rejected traditional advertising and built a multi-billion dollar empire by becoming a media company that sells energy drinks on the side, proving that the most effective marketing is to create, not interrupt, culture.

## Event Creation & Ownership

The first pillar of Red Bull's genius was realizing it was better to own the show than to just put your logo on it. Instead of sponsoring existing sports, they started creating their own fringe sporting events, which gave them complete control over the content and branding. This strategy came to life as early as 1992 when they launched "Red Bull Flugtag" in Vienna, a hilarious amateur flying machine competition perfectly designed to generate viral content...`;
}
