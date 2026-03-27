'use client';

import { useState } from 'react';
import DecodeResults from '@/components/DecodeResults';

interface Analysis {
  redFlags: { signal: string; explanation: string; severity: 'high' | 'medium' | 'low' }[];
  corporateSpeak: { phrase: string; translation: string }[];
  cultureSignals: { signal: string; type: 'positive' | 'negative'; explanation: string }[];
  salaryReality: string;
  overallScore: number;
  verdict: string;
}

const EXAMPLES = [
  { phrase: '"Fast-paced environment"', meaning: 'Understaffed and chaotic' },
  { phrase: '"Wear many hats"', meaning: "You'll do 3 jobs for 1 salary" },
  { phrase: '"Unlimited PTO"', meaning: 'PTO culture is frowned upon' },
  { phrase: '"Rockstar/Ninja"', meaning: 'Junior pay for senior expectations' },
  { phrase: '"Self-starter"', meaning: 'No management, no support' },
];

export default function Home() {
  const [jobDescription, setJobDescription] = useState('');
  const [loading, setLoading] = useState(false);
  const [analysis, setAnalysis] = useState<Analysis | null>(null);
  const [error, setError] = useState('');

  const handleDecode = async () => {
    if (!jobDescription.trim() || loading) return;

    setLoading(true);
    setError('');
    setAnalysis(null);

    try {
      const res = await fetch('/api/decode', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ jobDescription }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || 'Analysis failed. Please try again.');
        return;
      }

      setAnalysis(data);
    } catch {
      setError('Network error. Please check your connection and try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setAnalysis(null);
    setJobDescription('');
    setError('');
  };

  return (
    <main className="min-h-screen bg-gray-950 text-white">
      {/* Header */}
      <header className="border-b border-gray-800/60 px-4 py-4">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🔍</span>
            <span className="font-bold text-white text-lg tracking-tight">JDecoder</span>
          </div>
          <nav className="hidden sm:flex items-center gap-6 text-sm text-gray-400">
            <a href="#how-it-works" className="hover:text-white transition-colors">How it works</a>
            <a href="#pricing" className="hover:text-white transition-colors">Pricing</a>
          </nav>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 py-12">
        {!analysis ? (
          <>
            {/* Hero */}
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-950/60 border border-indigo-800/40 text-indigo-300 text-xs font-medium mb-6">
                <span>✨</span>
                <span>AI-powered job description analysis</span>
              </div>
              <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-4 text-white leading-tight">
                Decode Job Listings
                <br />
                <span className="text-indigo-400">Before You Apply</span>
              </h1>
              <p className="text-lg text-gray-400 max-w-2xl mx-auto leading-relaxed">
                Find red flags, translate corporate speak, and know what you&apos;re really applying for.
                Stop wasting 2 hours on jobs you&apos;d hate.
              </p>
            </div>

            {/* Decoder Box */}
            <div className="bg-gray-900/50 border border-gray-800 rounded-2xl p-6 mb-6 shadow-xl">
              <label className="block text-sm text-gray-400 mb-3 font-medium">
                Paste a job description below
              </label>
              <textarea
                value={jobDescription}
                onChange={e => setJobDescription(e.target.value)}
                placeholder="Paste the full job description here... We'll tell you what it actually means.

Example: 'We're looking for a rockstar full-stack engineer with a passion for our mission to join our fast-paced, collaborative family environment. Must be a self-starter comfortable with ambiguity. Competitive salary. Unlimited PTO.'"
                className="w-full h-52 bg-gray-950/60 border border-gray-700 rounded-xl px-4 py-3 text-gray-200 placeholder-gray-600 text-sm resize-none focus:outline-none focus:border-indigo-500 transition-colors"
                disabled={loading}
              />
              {error && (
                <div className="mt-3 flex items-start gap-2 text-red-400 text-sm bg-red-950/30 border border-red-800/40 rounded-xl px-4 py-3">
                  <span>⚠️</span>
                  <span>{error}</span>
                </div>
              )}
              <div className="mt-4 flex items-center justify-between flex-wrap gap-3">
                <span className="text-xs text-gray-600">
                  {jobDescription.length > 0 ? `${jobDescription.length} characters` : 'Minimum 50 characters'}
                </span>
                <button
                  onClick={handleDecode}
                  disabled={loading || jobDescription.trim().length < 50}
                  className="flex items-center gap-2 px-6 py-3 bg-indigo-600 hover:bg-indigo-500 disabled:bg-gray-700 disabled:text-gray-500 text-white font-semibold rounded-xl transition-all text-sm disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <>
                      <span className="animate-spin">⟳</span>
                      <span>Decoding...</span>
                    </>
                  ) : (
                    <>
                      <span>🔍</span>
                      <span>Decode It</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Loading state */}
            {loading && (
              <div className="bg-gray-900/40 border border-gray-800 rounded-2xl p-8 text-center">
                <div className="text-3xl mb-4 animate-pulse">🔍</div>
                <p className="text-gray-300 font-medium mb-1">Reading between the lines...</p>
                <p className="text-gray-500 text-sm">Decoding corporate speak, scanning for red flags</p>
              </div>
            )}

            {/* Examples Section */}
            <div id="how-it-works" className="mt-16">
              <div className="text-center mb-8">
                <h2 className="text-2xl font-bold text-white mb-2">We Speak Fluent HR</h2>
                <p className="text-gray-400 text-sm">Here&apos;s a taste of what we decode</p>
              </div>
              <div className="space-y-3">
                {EXAMPLES.map((ex, i) => (
                  <div key={i} className="flex flex-col sm:flex-row gap-2 sm:items-center">
                    <div className="flex-1 bg-gray-900/60 rounded-xl px-4 py-3 border border-gray-800">
                      <p className="text-gray-400 text-xs uppercase tracking-wider mb-1">They write</p>
                      <p className="text-white font-medium text-sm">{ex.phrase}</p>
                    </div>
                    <div className="hidden sm:block text-gray-600 text-xl flex-shrink-0">→</div>
                    <div className="flex-1 bg-indigo-950/30 rounded-xl px-4 py-3 border border-indigo-800/30">
                      <p className="text-indigo-400 text-xs uppercase tracking-wider mb-1">They mean</p>
                      <p className="text-indigo-200 font-medium text-sm">{ex.meaning}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* How it works */}
            <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-6">
              {[
                { icon: '📋', title: 'Paste the JD', desc: 'Copy the full job listing from LinkedIn, Indeed, or anywhere' },
                { icon: '🧠', title: 'AI Decodes It', desc: 'GPT-4 scans for red flags, corporate speak, and culture signals' },
                { icon: '✅', title: 'Make Smart Choices', desc: 'Get a score and verdict — decide in 30 seconds if it\'s worth applying' },
              ].map((step, i) => (
                <div key={i} className="bg-gray-900/40 border border-gray-800 rounded-2xl p-6 text-center">
                  <div className="text-3xl mb-3">{step.icon}</div>
                  <h3 className="font-bold text-white mb-2">{step.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{step.desc}</p>
                </div>
              ))}
            </div>

            {/* Pricing */}
            <div id="pricing" className="mt-16">
              <div className="text-center mb-8">
                <h2 className="text-2xl font-bold text-white mb-2">Pricing</h2>
                <p className="text-gray-400 text-sm">Cheaper than one wasted interview afternoon</p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-2xl mx-auto">
                <div className="bg-gray-900/40 border border-gray-800 rounded-2xl p-6">
                  <div className="text-2xl mb-2">🆓</div>
                  <h3 className="font-bold text-white text-lg mb-1">Free</h3>
                  <p className="text-gray-400 text-sm mb-4">3 decodes per day</p>
                  <ul className="space-y-2 text-sm text-gray-400">
                    <li>✅ Full AI analysis</li>
                    <li>✅ Red flag detection</li>
                    <li>✅ Corporate speak decoder</li>
                    <li>✅ Score + verdict</li>
                    <li>✅ Shareable summary</li>
                  </ul>
                </div>
                <div className="bg-indigo-950/30 border border-indigo-700/50 rounded-2xl p-6">
                  <div className="text-2xl mb-2">⚡</div>
                  <div className="flex items-baseline gap-1 mb-1">
                    <h3 className="font-bold text-white text-lg">Pro</h3>
                    <span className="text-indigo-300 font-bold text-xl">$7</span>
                    <span className="text-gray-400 text-sm">/mo</span>
                  </div>
                  <p className="text-gray-400 text-sm mb-4">For active job seekers</p>
                  <ul className="space-y-2 text-sm text-gray-400">
                    <li>✅ Unlimited decodes</li>
                    <li>✅ Decode history</li>
                    <li>✅ PDF export</li>
                    <li>✅ Email alerts for new JDs</li>
                    <li className="text-indigo-300">🔜 Coming soon</li>
                  </ul>
                </div>
              </div>
            </div>
          </>
        ) : (
          <DecodeResults analysis={analysis} onReset={handleReset} />
        )}
      </div>

      {/* Footer */}
      <footer className="border-t border-gray-800/60 px-4 py-8 mt-16">
        <div className="max-w-4xl mx-auto text-center text-gray-600 text-sm">
          <p>JDecoder — Decode job listings before you apply</p>
          <p className="mt-1 text-xs">Built with ❤️ for job seekers everywhere</p>
        </div>
      </footer>
    </main>
  );
}
