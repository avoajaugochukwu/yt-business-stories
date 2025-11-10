Of course. This is a fantastic evolution of the core concept. Shifting from self-help book wisdom to factual business case studies requires a significant change in the underlying logic, particularly regarding research and verification.

Here is a detailed Product Requirements Document (PRD) for the new AI-Powered Business Story Scripting Engine.

***

## PRD: AI-Powered Business Story Scripting Engine

**Version:** 1.0
**Date:** May 24, 2024
**Author:** AI Assistant

### 1. Vision & Overview

To empower content creators to produce high-quality, factual, and engaging video scripts about complex business stories and strategies. This engine will transform a single topic (e.g., "Red Bull's marketing") into a well-researched, narratively structured script, ready for production.

The core differentiator of this system is its **"Truth-First"** approach. Unlike creative writing, every strategic claim or narrative point will be derived from and supported by verifiable research, synthesized into a compelling story.

### 2. The Problem

Producing a high-quality business case study video is incredibly time-consuming. Creators face several challenges:

*   **Intensive Research:** It requires days of sifting through articles, financial reports, and interviews to find credible information.
*   **Narrative Synthesis:** Raw facts are boring. Structuring disparate data points into a compelling narrative with a clear beginning, middle, and end is a rare skill.
*   **Factual Accuracy:** Ensuring every claim is accurate and avoiding misinformation is critical for creator credibility but difficult to achieve.
*   **Identifying the "So What?":** Creators need to go beyond *what* happened to explain *why* it mattered and what the key takeaways are.

This engine aims to automate 80% of this workflow, moving the creator from idea to a strong first draft in minutes, not days.

### 3. Target Audience

*   **YouTube Documentary Creators:** Channels focusing on business, marketing, and strategy (e.g., ColdFusion, Wendover Productions, Johnny Harris).
*   **Business & Marketing Professionals:** Individuals creating content for LinkedIn, company blogs, or internal presentations.
*   **Students & Educators:** Those looking to understand and present business cases in an engaging format.

### 4. Core User Stories

*   **As a creator,** I want to enter a business topic (like "the marketing genius of Red Bull") and receive a factually accurate, narratively compelling script.
*   **As a creator,** I want the system to identify the key strategic pillars of the story, so I can structure my video around clear, powerful points.
*   **As a creator,** I want the script to be built on verifiable facts from real-world sources, so I can trust the output.
*   **As a creator,** I want the final script to be written in an engaging, storytelling tone, not like a dry academic paper.

### 5. The Adapted 5-Step Scripting Workflow

The existing 5-step pipeline will be adapted to prioritize factual research and narrative construction over philosophical interpretation. The flow is modified to be Research-First.

---

#### **Step 1: Thesis Formulation** (Adaptation of "Core Question")

*   **Objective:** To transform a broad user topic into a sharp, debatable **Thesis Statement** that will serve as the central argument of the script.
*   **Inputs:**
    *   `Business Topic`: e.g., "Red Bull's Marketing Strategy"
    *   `Key Angle/Question`: e.g., "How did they become a media company instead of just a beverage company?"
*   **Process:** The AI analyzes the inputs to formulate a strong, clear thesis that the rest of the script will aim to prove.
*   **LLM Used:** **OpenAI (GPT-4o / GPT-4 Turbo)**. Its strength in synthesis is ideal for this task.
*   **Output:** A single thesis statement.
    *   *Example Output:* "This is the story of how Red Bull rejected traditional advertising and built a multi-billion dollar empire by becoming a media company that sells energy drinks on the side, proving that the most effective marketing is to create, not interrupt, culture."

---

#### **Step 2: Deep Research & Dossier Compilation** (New Foundational Step)

*   **Objective:** To conduct comprehensive, web-based research to gather all verifiable facts, data points, timelines, key figures, and notable events related to the thesis. This is the truth-gathering phase.
*   **Inputs:**
    *   `Business Topic`
    *   The `Thesis Statement` from Step 1.
*   **Process:** An AI agent is dispatched to perform a deep search. The prompt will be highly structured, demanding specific categories of information.
*   **LLM Used:** **Perplexity AI (sonar-pro)**. This is non-negotiable. Perplexity's ability to perform live web searches and cite sources is critical for the "Truth-First" principle.
*   **Output:** A raw, unstructured text "dossier" containing all the gathered research, including:
    *   Key dates and timeline of events.
    *   Names of key executives and figures.
    *   Specific marketing campaigns (e.g., Stratos jump).
    *   Financial data, market share statistics.
    *   Direct quotes from founders or press.
    *   Analysis from credible business publications.

---

#### **Step 3: Strategic Pillar Extraction** (Adaptation of "Core Principles")

*   **Objective:** To have an AI analyze the entire research dossier from Step 2 and identify the 3-5 core **Strategic Pillars** that support the Thesis Statement. These are the foundational columns upon which the narrative will be built.
*   **Inputs:**
    *   `Thesis Statement`
    *   The raw research `Dossier` from Perplexity.
*   **Process:** The AI acts as a business strategist, clustering the raw facts from the dossier into thematic strategic initiatives.
*   **LLM Used:** **OpenAI (GPT-4o / GPT-4 Turbo)**. This task requires high-level reasoning and categorization of messy, unstructured data, which GPT-4 excels at.
*   **Output:** A list of 3-5 Strategic Pillars with brief descriptions.
    *   *Example Output for Red Bull:*
        1.  **Pillar:** Event Creation & Ownership. **Description:** Instead of sponsoring existing events, Red Bull created their own fringe sporting events (e.g., Flugtag, Air Race), giving them full control over branding and content.
        2.  **Pillar:** The Athlete as the Hero. **Description:** Red Bull built its brand around the stories of sponsored athletes, making them the heroes of documentary-style content, not just walking billboards.
        3.  **Pillar:** Content as the Product. **Description:** They established Red Bull Media House to produce high-quality films, magazines, and TV shows, which attracted an audience independently of the drink itself.

---

#### **Step 4: Narrative Structuring** (Adaptation of "Script Outline")

*   **Objective:** To merge the Strategic Pillars (the "what") with the factual research (the "proof") into a structured narrative outline.
*   **Inputs:**
    *   `Thesis Statement`
    *   `Strategic Pillars`
    *   The research `Dossier`
*   **Process:** For each pillar, the AI constructs a 3-level hierarchy that flows from claim to evidence to impact. This structure is designed for building a persuasive, evidence-based argument.
*   **LLM Used:** **OpenAI (GPT-4o / GPT-4 Turbo)** for its superior structural and logical capabilities.
*   **Output:** A structured outline with a new 3-level hierarchy for each module:
    *   **Level 1: The Pillar (The "What"):** State the Strategic Pillar.
    *   **Level 2: The Proof (The "How"):** Extract 2-3 specific, verifiable facts, events, or data points from the research dossier that directly support this pillar.
    *   **Level 3: The Impact (The "So What?"):** A 1-sentence summary of the business outcome or significance of this pillar.
    *   *Example Output for one module:*
        *   **Pillar:** Event Creation & Ownership.
        *   **Proof:**
            *   Launched "Flugtag" in 1992, an amateur flying machine competition that generated massive, free user-generated content and local media coverage.
            *   Created the Red Bull Air Race in 2003, a global sporting event with its own broadcast rights and ticket sales.
        *   **Impact:** This strategy gave Red Bull complete brand control and turned marketing expenses into potential revenue-generating assets.

---

#### **Step 5: Script Generation** (Adaptation of "Final Script")

*   **Objective:** To transform the structured, fact-based outline into a polished, flowing, and narratively engaging script.
*   **Inputs:**
    *   `Thesis Statement`
    *   The full `Narrative Outline`
    *   `Target Word Count`
*   **Process:** The AI writer's persona is shifted from a "wise coach" to an **"expert business storyteller"** (like a Vox or Business Insider journalist). The prompt will heavily emphasize weaving the "Proof" points into the narrative seamlessly.
*   **LLM Used:** **Anthropic (Claude 3.5 Sonnet / Opus)**. Claude's strength in producing high-quality, long-form prose and adopting a specific persona makes it the perfect choice for this final, crucial step.
*   **Output:** A finished, human-readable script in clean prose, with an introduction that states the thesis, body paragraphs that explore each pillar with evidence, and a conclusion that summarizes the key takeaways.

### 6. Code Structure & Implementation Plan

The implementation will mirror the existing structure to maximize code reuse.

1.  **New Prompts:** Create a new file `lib/prompts/business-prompts.ts` to house the 5 new prompts for this workflow. This keeps concerns separate.

2.  **API Endpoints:** Create a new set of API routes for the business workflow:
    *   `POST /api/business/generate-thesis` (Step 1)
    *   `POST /api/business/conduct-research` (Step 2)
    *   `POST /api/business/extract-pillars` (Step 3)
    *   `POST /api/business/create-outline` (Step 4)
    *   `POST /api/business/final-script` (Step 5)

3.  **Front-End (`page.tsx`):**
    *   Create a new page, e.g., `/business-scripting`, or add a toggle to the existing `/scripting` page to switch between "Book Wisdom" and "Business Story" modes.
    *   The front-end state management will be updated to handle the new data structures (Thesis, Dossier, Pillars, Narrative Outline).
    *   The `handleGenerate` function will be modified to call the new sequence of API endpoints, updating the UI with progress at each step (e.g., "Compiling research dossier...", "Identifying strategic pillars...").

4.  **LLM Clients:**
    *   The Perplexity client in `/app/api/research/augmented/route.ts` will be reused and adapted for the new `/api/business/conduct-research` route.
    *   The OpenAI and Anthropic clients will be used in their respective new API routes.

### 7. Out of Scope

*   **Visualization & Media Generation:** As per the request, this PRD does not cover scene breakdown, character generation, or image/video creation. The output is a text-based script only.
*   **User Accounts & Database:** This remains a session-based tool. No data is saved on a server.
*   **UI for Fact-Checking:** While the script is based on verifiable facts, a UI for linking script sentences directly to the source articles from the Perplexity research is out of scope for V1 but a key feature for a future iteration.