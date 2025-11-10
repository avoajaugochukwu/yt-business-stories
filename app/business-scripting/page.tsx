'use client';

/**
 * Business Story Scripting Page
 * Main UI for the 5-step AI-powered business story scripting workflow
 */

import { useState } from 'react';
import type { WorkflowState, Pillar, OutlineModule } from '@/lib/types/business';

const WORKFLOW_STEPS = [
  { id: 1, name: 'Thesis', description: 'Formulating core argument' },
  { id: 2, name: 'Research', description: 'Gathering facts & data' },
  { id: 3, name: 'Pillars', description: 'Extracting strategic themes' },
  { id: 4, name: 'Outline', description: 'Structuring narrative' },
  { id: 5, name: 'Script', description: 'Generating final prose' },
] as const;

export default function BusinessScriptingPage() {
  const [state, setState] = useState<WorkflowState>({
    step: 1,
    businessTopic: '',
    keyAngle: '',
    targetMinutes: undefined,
    loading: false,
  });

  const [showFullDossier, setShowFullDossier] = useState(false);

  // Handle workflow execution
  const handleGenerate = async () => {
    if (!state.businessTopic.trim()) {
      setState((prev) => ({ ...prev, error: 'Please enter a business topic' }));
      return;
    }

    try {
      // Step 1: Generate Thesis
      setState((prev) => ({ ...prev, step: 1, loading: true, error: undefined }));
      const thesisResponse = await fetch('/api/business/generate-thesis', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          businessTopic: state.businessTopic,
          keyAngle: state.keyAngle || undefined,
        }),
      });

      if (!thesisResponse.ok) {
        const error = await thesisResponse.json();
        throw new Error(error.details || error.error);
      }

      const { thesis } = await thesisResponse.json();
      setState((prev) => ({ ...prev, thesis }));

      // Step 2: Conduct Research
      setState((prev) => ({ ...prev, step: 2 }));
      const researchResponse = await fetch('/api/business/conduct-research', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          businessTopic: state.businessTopic,
          thesis,
        }),
      });

      if (!researchResponse.ok) {
        const error = await researchResponse.json();
        throw new Error(error.details || error.error);
      }

      const { dossier } = await researchResponse.json();
      setState((prev) => ({ ...prev, dossier }));

      // Step 3: Extract Pillars
      setState((prev) => ({ ...prev, step: 3 }));
      const pillarsResponse = await fetch('/api/business/extract-pillars', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ thesis, dossier }),
      });

      if (!pillarsResponse.ok) {
        const error = await pillarsResponse.json();
        throw new Error(error.details || error.error);
      }

      const { pillars } = await pillarsResponse.json();
      setState((prev) => ({ ...prev, pillars }));

      // Step 4: Create Outline
      setState((prev) => ({ ...prev, step: 4 }));
      const outlineResponse = await fetch('/api/business/create-outline', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ thesis, pillars, dossier }),
      });

      if (!outlineResponse.ok) {
        const error = await outlineResponse.json();
        throw new Error(error.details || error.error);
      }

      const { outline } = await outlineResponse.json();
      setState((prev) => ({ ...prev, outline }));

      // Step 5: Generate Final Script
      setState((prev) => ({ ...prev, step: 5 }));

      // Calculate target word count from minutes (150 words per minute)
      const targetWordCount = state.targetMinutes ? state.targetMinutes * 150 : undefined;

      const scriptResponse = await fetch('/api/business/final-script', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          thesis,
          outline,
          targetWordCount,
        }),
      });

      if (!scriptResponse.ok) {
        const error = await scriptResponse.json();
        throw new Error(error.details || error.error);
      }

      const { script } = await scriptResponse.json();
      setState((prev) => ({ ...prev, script, loading: false }));
    } catch (error) {
      setState((prev) => ({
        ...prev,
        loading: false,
        error: error instanceof Error ? error.message : 'An unknown error occurred',
      }));
    }
  };

  // Reset workflow
  const handleReset = () => {
    setState({
      step: 1,
      businessTopic: '',
      keyAngle: '',
      loading: false,
    });
    setShowFullDossier(false);
  };

  // Copy script to clipboard
  const handleCopyScript = () => {
    if (state.script) {
      navigator.clipboard.writeText(state.script);
      alert('Script copied to clipboard!');
    }
  };

  // Download script as text file
  const handleDownloadScript = () => {
    if (state.script) {
      const blob = new Blob([state.script], { type: 'text/plain' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${state.businessTopic.replace(/[^a-z0-9]/gi, '-').toLowerCase()}-script.txt`;
      a.click();
      URL.revokeObjectURL(url);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-slate-900 mb-4">
            AI-Powered Business Story Scripting
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Transform any business topic into a well-researched, narratively compelling video
            script in minutes
          </p>
        </div>

        {/* Input Form */}
        {!state.thesis && (
          <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
            <div className="space-y-6">
              <div>
                <label htmlFor="businessTopic" className="block text-sm font-semibold text-slate-700 mb-2">
                  Business Topic *
                </label>
                <input
                  id="businessTopic"
                  type="text"
                  placeholder="e.g., Red Bull's marketing strategy"
                  value={state.businessTopic}
                  onChange={(e) => setState((prev) => ({ ...prev, businessTopic: e.target.value }))}
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  disabled={state.loading}
                />
              </div>

              <div>
                <label htmlFor="keyAngle" className="block text-sm font-semibold text-slate-700 mb-2">
                  Key Angle (Optional)
                </label>
                <input
                  id="keyAngle"
                  type="text"
                  placeholder="e.g., How did they become a media company?"
                  value={state.keyAngle}
                  onChange={(e) => setState((prev) => ({ ...prev, keyAngle: e.target.value }))}
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  disabled={state.loading}
                />
              </div>

              <div>
                <label htmlFor="targetMinutes" className="block text-sm font-semibold text-slate-700 mb-2">
                  Desired Video Length (Optional)
                </label>
                <input
                  id="targetMinutes"
                  type="number"
                  min="1"
                  max="30"
                  placeholder="Leave empty for default (10-13 min)"
                  value={state.targetMinutes ?? ''}
                  onChange={(e) => setState((prev) => ({ ...prev, targetMinutes: e.target.value ? Number(e.target.value) : undefined }))}
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  disabled={state.loading}
                />
                <p className="text-xs text-slate-500 mt-1">
                  {state.targetMinutes
                    ? `≈ ${state.targetMinutes * 150} words (at 150 words/min)`
                    : 'Default: 1500-2000 words (≈10-13 minutes)'}
                </p>
              </div>

              <button
                onClick={handleGenerate}
                disabled={state.loading || !state.businessTopic.trim()}
                className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-slate-400 text-white font-semibold py-4 px-6 rounded-lg transition-colors duration-200 shadow-md"
              >
                {state.loading ? 'Generating...' : 'Generate Script'}
              </button>

              {state.error && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
                  <strong>Error:</strong> {state.error}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Progress Indicator */}
        {state.loading && (
          <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
            <div className="flex justify-between items-center mb-4">
              {WORKFLOW_STEPS.map((step, index) => (
                <div key={step.id} className="flex items-center">
                  <div
                    className={`flex flex-col items-center ${
                      state.step === step.id ? 'opacity-100' : state.step > step.id ? 'opacity-60' : 'opacity-30'
                    }`}
                  >
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center font-bold mb-2 ${
                        state.step === step.id
                          ? 'bg-blue-600 text-white ring-4 ring-blue-200'
                          : state.step > step.id
                          ? 'bg-green-500 text-white'
                          : 'bg-slate-300 text-slate-600'
                      }`}
                    >
                      {state.step > step.id ? '✓' : step.id}
                    </div>
                    <div className="text-center">
                      <div className="text-sm font-semibold text-slate-900">{step.name}</div>
                      <div className="text-xs text-slate-600">{step.description}</div>
                    </div>
                  </div>
                  {index < WORKFLOW_STEPS.length - 1 && (
                    <div
                      className={`h-1 w-16 mx-2 ${
                        state.step > step.id ? 'bg-green-500' : 'bg-slate-300'
                      }`}
                    />
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Thesis Display */}
        {state.thesis && (
          <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
            <h2 className="text-2xl font-bold text-slate-900 mb-4 flex items-center">
              <span className="bg-blue-600 text-white w-8 h-8 rounded-full flex items-center justify-center mr-3 text-sm">
                1
              </span>
              Thesis Statement
            </h2>
            <p className="text-lg text-slate-700 italic border-l-4 border-blue-600 pl-4">
              {state.thesis}
            </p>
          </div>
        )}

        {/* Research Dossier Display */}
        {state.dossier && (
          <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
            <h2 className="text-2xl font-bold text-slate-900 mb-4 flex items-center">
              <span className="bg-blue-600 text-white w-8 h-8 rounded-full flex items-center justify-center mr-3 text-sm">
                2
              </span>
              Research Dossier
            </h2>
            <div className="text-slate-700">
              {showFullDossier ? (
                <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed">
                  {state.dossier}
                </pre>
              ) : (
                <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed line-clamp-6">
                  {state.dossier.substring(0, 500)}...
                </pre>
              )}
              <button
                onClick={() => setShowFullDossier(!showFullDossier)}
                className="mt-4 text-blue-600 hover:text-blue-700 font-semibold text-sm"
              >
                {showFullDossier ? 'Show Less' : 'Show Full Dossier'}
              </button>
            </div>
          </div>
        )}

        {/* Strategic Pillars Display */}
        {state.pillars && (
          <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
            <h2 className="text-2xl font-bold text-slate-900 mb-4 flex items-center">
              <span className="bg-blue-600 text-white w-8 h-8 rounded-full flex items-center justify-center mr-3 text-sm">
                3
              </span>
              Strategic Pillars
            </h2>
            <div className="space-y-4">
              {state.pillars.map((pillar, index) => (
                <div key={index} className="border-l-4 border-blue-600 pl-4 py-2">
                  <h3 className="text-lg font-bold text-slate-900 mb-1">{pillar.title}</h3>
                  <p className="text-slate-700">{pillar.description}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Narrative Outline Display */}
        {state.outline && (
          <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
            <h2 className="text-2xl font-bold text-slate-900 mb-4 flex items-center">
              <span className="bg-blue-600 text-white w-8 h-8 rounded-full flex items-center justify-center mr-3 text-sm">
                4
              </span>
              Narrative Outline
            </h2>
            <div className="space-y-6">
              {state.outline.map((module, index) => (
                <div key={index} className="border border-slate-200 rounded-lg p-6">
                  <h3 className="text-xl font-bold text-slate-900 mb-3">{module.pillar}</h3>
                  <div className="mb-4">
                    <h4 className="text-sm font-semibold text-slate-700 mb-2">Proof Points:</h4>
                    <ul className="list-disc list-inside space-y-2 text-slate-700">
                      {module.proof.map((proof, pIndex) => (
                        <li key={pIndex} className="text-sm">
                          {proof.fact}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="bg-slate-50 rounded-lg p-4">
                    <h4 className="text-sm font-semibold text-slate-700 mb-2">Impact:</h4>
                    <p className="text-slate-700 text-sm">{module.impact}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Final Script Display */}
        {state.script && (
          <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-bold text-slate-900 flex items-center">
                <span className="bg-green-600 text-white w-8 h-8 rounded-full flex items-center justify-center mr-3 text-sm">
                  ✓
                </span>
                Final Script
              </h2>
              <div className="flex gap-2">
                <button
                  onClick={handleCopyScript}
                  className="bg-slate-600 hover:bg-slate-700 text-white font-semibold py-2 px-4 rounded-lg text-sm transition-colors duration-200"
                >
                  Copy
                </button>
                <button
                  onClick={handleDownloadScript}
                  className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg text-sm transition-colors duration-200"
                >
                  Download
                </button>
                <button
                  onClick={handleReset}
                  className="bg-red-600 hover:bg-red-700 text-white font-semibold py-2 px-4 rounded-lg text-sm transition-colors duration-200"
                >
                  New Script
                </button>
              </div>
            </div>
            <div className="prose max-w-none">
              <pre className="whitespace-pre-wrap font-sans text-base leading-relaxed text-slate-800">
                {state.script}
              </pre>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
