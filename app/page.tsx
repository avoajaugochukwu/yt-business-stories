import Link from "next/link";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-50 to-slate-100">
      <main className="flex flex-col items-center justify-center px-8 py-16 text-center max-w-4xl">
        <div className="mb-8">
          <h1 className="text-5xl font-bold text-slate-900 mb-4">
            AI-Powered Business Story Scripting
          </h1>
          <p className="text-xl text-slate-600 max-w-2xl">
            Transform business topics into well-researched, narratively compelling video scripts
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-xl p-8 mb-8 max-w-2xl">
          <h2 className="text-2xl font-bold text-slate-900 mb-4">How It Works</h2>
          <div className="space-y-4 text-left">
            <div className="flex items-start">
              <span className="bg-blue-600 text-white w-8 h-8 rounded-full flex items-center justify-center mr-3 flex-shrink-0 font-bold">
                1
              </span>
              <div>
                <h3 className="font-semibold text-slate-900">Thesis Formulation</h3>
                <p className="text-slate-600 text-sm">
                  Transform your topic into a sharp, compelling thesis statement
                </p>
              </div>
            </div>
            <div className="flex items-start">
              <span className="bg-blue-600 text-white w-8 h-8 rounded-full flex items-center justify-center mr-3 flex-shrink-0 font-bold">
                2
              </span>
              <div>
                <h3 className="font-semibold text-slate-900">Deep Research</h3>
                <p className="text-slate-600 text-sm">
                  Comprehensive web research with citations and verifiable facts
                </p>
              </div>
            </div>
            <div className="flex items-start">
              <span className="bg-blue-600 text-white w-8 h-8 rounded-full flex items-center justify-center mr-3 flex-shrink-0 font-bold">
                3
              </span>
              <div>
                <h3 className="font-semibold text-slate-900">Strategic Pillars</h3>
                <p className="text-slate-600 text-sm">
                  Extract 3-5 core strategic themes that support your thesis
                </p>
              </div>
            </div>
            <div className="flex items-start">
              <span className="bg-blue-600 text-white w-8 h-8 rounded-full flex items-center justify-center mr-3 flex-shrink-0 font-bold">
                4
              </span>
              <div>
                <h3 className="font-semibold text-slate-900">Narrative Outline</h3>
                <p className="text-slate-600 text-sm">
                  Build evidence-based structure with proof points and impact
                </p>
              </div>
            </div>
            <div className="flex items-start">
              <span className="bg-blue-600 text-white w-8 h-8 rounded-full flex items-center justify-center mr-3 flex-shrink-0 font-bold">
                5
              </span>
              <div>
                <h3 className="font-semibold text-slate-900">Final Script</h3>
                <p className="text-slate-600 text-sm">
                  Generate polished, engaging prose ready for production
                </p>
              </div>
            </div>
          </div>
        </div>

        <Link
          href="/business-scripting"
          className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-lg py-4 px-8 rounded-lg shadow-lg transition-colors duration-200"
        >
          Get Started
        </Link>

        <p className="text-slate-500 text-sm mt-8">
          Powered by OpenAI GPT-4, Perplexity AI, and Anthropic Claude
        </p>
      </main>
    </div>
  );
}
