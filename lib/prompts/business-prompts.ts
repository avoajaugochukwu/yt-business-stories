/**
 * Specialized prompts for the AI-Powered Business Story Scripting Engine
 * Based on the 5-step workflow: Thesis → Research → Pillars → Outline → Script
 */

import { ThesisInput, ResearchInput, PillarInput, OutlineInput, ScriptInput } from '@/lib/types/business';

/**
 * Step 1: Thesis Formulation
 * LLM: OpenAI GPT-4
 * Purpose: Transform a broad business topic into a sharp, debatable thesis statement
 */
export function generateThesisPrompt(input: ThesisInput): string {
  const angleContext = input.keyAngle
    ? `The creator wants to focus on this specific angle: "${input.keyAngle}"`
    : '';

  return `You are a business strategy expert crafting a compelling thesis statement for a documentary-style video script.

**Business Topic**: ${input.businessTopic}
${angleContext}

Your task is to create a single, powerful thesis statement that will serve as the central argument of a video script. The thesis should:

1. Be **specific and debatable** - not a generic observation
2. Identify the **core strategic insight** or unique approach that made this business story remarkable
3. Set up a narrative arc that can be proven through facts and examples
4. Be written in an engaging, slightly provocative tone (think Vox, ColdFusion, or Business Insider)
5. Be 1-3 sentences maximum

**Good thesis examples:**
- "This is the story of how Red Bull rejected traditional advertising and built a multi-billion dollar empire by becoming a media company that sells energy drinks on the side, proving that the most effective marketing is to create, not interrupt, culture."
- "Netflix didn't just kill Blockbuster—it rewrote the entire playbook for media by betting on a counterintuitive truth: subscribers are more valuable than sales."

**Bad thesis examples (avoid these):**
- "Apple is a very successful company." (Too generic, not debatable)
- "Amazon uses various strategies to grow." (Too vague, no insight)

Return ONLY the thesis statement, nothing else. No preamble, no explanations.`;
}

/**
 * Step 2: Deep Research & Dossier Compilation
 * LLM: Perplexity AI (sonar-pro)
 * Purpose: Conduct comprehensive web research with citations
 */
export function generateResearchPrompt(input: ResearchInput): string {
  return `You are a research analyst conducting deep research for a business case study documentary.

**Business Topic**: ${input.businessTopic}
**Thesis Statement**: ${input.thesis}

Your task is to compile a comprehensive research dossier that gathers all verifiable facts, data, and insights that support or relate to this thesis.

**Required Information Categories:**

1. **Timeline of Key Events**
   - Critical dates, milestones, turning points
   - When did major strategic decisions happen?

2. **Key People & Leadership**
   - Founders, executives, key decision-makers
   - Relevant quotes or statements from these individuals

3. **Strategic Initiatives & Campaigns**
   - Specific marketing campaigns, product launches, or strategic moves
   - Concrete examples that illustrate the thesis

4. **Financial Data & Business Metrics**
   - Revenue figures, market share, growth rates
   - ROI of specific initiatives (if available)
   - Valuation milestones

5. **Competitive Context**
   - How competitors approached similar challenges
   - What made this company's approach different?

6. **Outcomes & Impact**
   - Measurable results of their strategies
   - Industry recognition or awards
   - Long-term business impact

**Research Guidelines:**
- Prioritize FACTS over opinions
- Focus on VERIFIABLE information from credible sources
- Include specific numbers, dates, and names whenever possible
- Cite your sources inline (e.g., "According to Forbes 2023...")
- If you find contradictory information, note both perspectives

Compile everything into a detailed, well-organized research dossier. This is raw research material—don't worry about narrative flow yet. Focus on gathering comprehensive, accurate information.`;
}

/**
 * Step 3: Strategic Pillar Extraction
 * LLM: OpenAI GPT-4
 * Purpose: Identify 3-5 core strategic themes from research
 */
export function generatePillarsPrompt(input: PillarInput): string {
  return `You are a business strategist analyzing a research dossier to identify the core strategic pillars of a business success story.

**Thesis Statement**: ${input.thesis}

**Research Dossier**:
${input.dossier}

Your task is to analyze this research and extract 3-5 **Strategic Pillars**—the foundational strategic themes that support the thesis statement.

**What is a Strategic Pillar?**
A pillar is a major, repeatable strategic approach or principle that contributed to the business's success. Each pillar should:
- Be a **distinct strategic theme** (not overlapping with other pillars)
- Be **directly supported by evidence** in the research dossier
- **Support the thesis statement** in a clear way
- Be **actionable and specific** (not generic business advice)

**Example Pillars for Red Bull:**
1. **Event Creation & Ownership** - Instead of sponsoring existing events, Red Bull created their own fringe sporting events, giving them full control over branding and content.
2. **The Athlete as the Hero** - Red Bull built its brand around the stories of sponsored athletes, making them heroes of documentary-style content.
3. **Content as the Product** - They established Red Bull Media House to produce high-quality content that attracted audiences independently of the drink itself.

**Output Format (JSON):**
Return a JSON array of 3-5 pillars, each with:
- "title": A short, punchy title (4-8 words)
- "description": A 1-2 sentence description of the strategic approach (30-50 words)

Example:
\`\`\`json
[
  {
    "title": "Event Creation & Ownership",
    "description": "Instead of sponsoring existing events, Red Bull created their own fringe sporting events (e.g., Flugtag, Air Race), giving them full control over branding and content."
  }
]
\`\`\`

Return ONLY valid JSON, no other text.`;
}

/**
 * Step 4: Narrative Structuring
 * LLM: OpenAI GPT-4
 * Purpose: Build evidence-based outline with Pillar → Proof → Impact hierarchy
 */
export function generateOutlinePrompt(input: OutlineInput): string {
  const pillarsText = input.pillars.map((p, i) => `${i + 1}. **${p.title}**: ${p.description}`).join('\n');

  return `You are a documentary script writer creating a detailed narrative outline for a business case study video.

**Thesis Statement**: ${input.thesis}

**Strategic Pillars**:
${pillarsText}

**Research Dossier**:
${input.dossier}

Your task is to create a structured narrative outline that transforms the strategic pillars into a compelling, evidence-based story.

**Outline Structure:**
For each pillar, create a module with 3 levels:

1. **The Pillar (The "What")** - State the strategic pillar
2. **The Proof (The "How")** - Extract 2-3 specific, verifiable facts, events, or data points from the research dossier that prove this pillar. These should be:
   - Concrete and specific (with numbers, dates, names)
   - Directly from the research dossier (not made up)
   - Compelling and illustrative examples
3. **The Impact (The "So What?")** - A 1-2 sentence summary of the business outcome or significance of this pillar

**Example Module:**
\`\`\`json
{
  "pillar": "Event Creation & Ownership",
  "proof": [
    {
      "fact": "Launched 'Flugtag' in 1992, an amateur flying machine competition that generated massive user-generated content and local media coverage in over 35 countries.",
      "context": "This was one of their first owned events"
    },
    {
      "fact": "Created the Red Bull Air Race in 2003, a global sporting event with its own broadcast rights that attracted 2.5 million live spectators by 2010.",
      "context": "Transformed marketing expense into revenue stream"
    }
  ],
  "impact": "This strategy gave Red Bull complete brand control and turned marketing expenses into potential revenue-generating assets, fundamentally changing how they approached brand building."
}
\`\`\`

**Output Format:**
Return a JSON array of outline modules (one per pillar). Return ONLY valid JSON, no other text.`;
}

/**
 * Step 5: Script Generation
 * LLM: Anthropic Claude 3.5 Sonnet
 * Purpose: Transform outline into polished, engaging prose
 */
export function generateScriptPrompt(input: ScriptInput): string {
  const outlineText = input.outline.map((module, i) => {
    const proofPoints = module.proof.map(p => `   - ${p.fact}`).join('\n');
    return `**Pillar ${i + 1}: ${module.pillar}**
Proof:
${proofPoints}
Impact: ${module.impact}`;
  }).join('\n\n');

  const wordCountGuidance = input.targetWordCount
    ? `Target word count: approximately ${input.targetWordCount} words.`
    : 'Aim for 1500-2000 words total.';

  return `You are an expert business documentary scriptwriter in the style of Vox, ColdFusion, or Johnny Harris. Your writing is:
- Engaging and narrative-driven (telling a story, not listing facts)
- Grounded in verifiable facts and specific examples
- Insightful, revealing the "why" behind the "what"
- Written for an intelligent, curious audience
- Conversational but authoritative

**Thesis Statement**: ${input.thesis}

**Narrative Outline**:
${outlineText}

Your task is to write a complete video script that transforms this outline into flowing, compelling prose.

**Script Structure:**

1. **Opening Hook** (100-150 words)
   - Start with an attention-grabbing scene, statistic, or question
   - Introduce the business/topic in an intriguing way
   - State the thesis clearly

2. **Body Sections** (One per pillar)
   - Weave the proof points into a narrative (don't just list them)
   - Use transitions to connect ideas smoothly
   - Include the "impact" insight to show why it matters
   - Use specific examples, numbers, and names from the proof points

3. **Conclusion** (100-150 words)
   - Synthesize the key takeaways
   - Connect back to the thesis
   - End with a thought-provoking insight or question

**Writing Guidelines:**
- ${wordCountGuidance}
- Write in present or past tense (not future)
- Use active voice and vivid verbs
- Include rhetorical questions to engage the audience
- Vary sentence length for rhythm
- NO generic business jargon or clichés
- Every claim should be backed by evidence from the outline

Write the complete script now. Return ONLY the script text, no metadata or formatting markers.`;
}
