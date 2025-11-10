/**
 * TypeScript type definitions for the AI-Powered Business Story Scripting Engine
 * Based on the 5-step workflow defined in scripting-prd.md
 */

// Step 1: Thesis Formulation
export interface ThesisInput {
  businessTopic: string;
  keyAngle?: string; // Optional angle/question to focus the thesis
}

export interface ThesisOutput {
  thesis: string;
}

// Step 2: Deep Research & Dossier Compilation
export interface ResearchInput {
  businessTopic: string;
  thesis: string;
}

export interface ResearchOutput {
  dossier: string; // Raw, unstructured text containing all research
  sources?: string[]; // Optional: Array of source URLs for citation
}

// Step 3: Strategic Pillar Extraction
export interface Pillar {
  title: string;
  description: string;
}

export interface PillarInput {
  thesis: string;
  dossier: string;
}

export interface PillarOutput {
  pillars: Pillar[]; // 3-5 strategic pillars
}

// Step 4: Narrative Structuring
export interface ProofPoint {
  fact: string;
  context?: string;
}

export interface OutlineModule {
  pillar: string; // The Strategic Pillar (Level 1)
  proof: ProofPoint[]; // 2-3 specific facts/events (Level 2)
  impact: string; // Business outcome/significance (Level 3)
}

export interface OutlineInput {
  thesis: string;
  pillars: Pillar[];
  dossier: string;
}

export interface OutlineOutput {
  outline: OutlineModule[];
}

// Step 5: Script Generation
export interface ScriptInput {
  thesis: string;
  outline: OutlineModule[];
  targetWordCount?: number; // Optional target word count
}

export interface ScriptOutput {
  script: string;
  wordCount: number;
}

// Complete workflow state
export interface WorkflowState {
  step: 1 | 2 | 3 | 4 | 5;
  businessTopic: string;
  keyAngle?: string;
  targetMinutes?: number; // Optional desired video length in minutes
  thesis?: string;
  dossier?: string;
  pillars?: Pillar[];
  outline?: OutlineModule[];
  script?: string;
  error?: string;
  loading: boolean;
}

// API Error Response
export interface ApiError {
  error: string;
  details?: string;
}
