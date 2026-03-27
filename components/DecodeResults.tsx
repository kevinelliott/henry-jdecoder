'use client';

import { useState } from 'react';
import ScoreRing from './ScoreRing';
import RedFlagCard from './RedFlagCard';

interface RedFlag {
  signal: string;
  explanation: string;
  severity: 'high' | 'medium' | 'low';
}

interface CorporateSpeak {
  phrase: string;
  translation: string;
}

interface CultureSignal {
  signal: string;
  type: 'positive' | 'negative';
  explanation: string;
}

interface Analysis {
  redFlags: RedFlag[];
  corporateSpeak: CorporateSpeak[];
  cultureSignals: CultureSignal[];
  salaryReality: string;
  overallScore: number;
  verdict: string;
}

interface DecodeResultsProps {
  analysis: Analysis;
  onReset: () => void;
}

const verdictConfig: Record<string, { bg: string; text: string; icon: string }> = {
  'Apply with confidence': {
    bg: 'bg-green-900/40 border-green-700/50',
    text: 'text-green-300',
    icon: '✅',
  },
  'Proceed with caution': {
    bg: 'bg-yellow-900/30 border-yellow-700/50',
    text: 'text-yellow-300',
    icon: '⚡',
  },
  'Major red flags': {
    bg: 'bg-orange-900/30 border-orange-700/50',
    text: 'text-orange-300',
    icon: '🚩',
  },
  'Run': {
    bg: 'bg-red-900/30 border-red-700/50',
    text: 'text-red-300',
    icon: '🏃',
  },
};

export default function DecodeResults({ analysis, onReset }: DecodeResultsProps) {
  const [copied, setCopied] = useState(false);

  const sortedFlags = [...(analysis.redFlags || [])].sort((a, b) => {
    const order = { high: 0, medium: 1, low: 2 };
    return (order[a.severity] ?? 1) - (order[b.severity] ?? 1);
  });

  const highFlags = sortedFlags.filter(f => f.severity === 'high').length;
  const verdict = analysis.verdict || 'Proceed with caution';
  const vConfig = verdictConfig[verdict] || verdictConfig['Proceed with caution'];

  const handleShare = async () => {
    const flagLines = sortedFlags
      .slice(0, 5)
      .map(f => `${f.severity === 'high' ? '🚨' : f.severity === 'medium' ? '⚠️' : '📌'} ${f.signal}: ${f.explanation}`)
      .join('\n');

    const speakLines = (analysis.corporateSpeak || [])
      .slice(0, 4)
      .map(cs => `"${cs.phrase}" → ${cs.translation}`)
      .join('\n');

    const text = `🔍 Job Description Decoded via jdecoder.henrythegreat.com

Score: ${analysis.overallScore}/100
Verdict: ${verdict}

🚩 Red Flags (${sortedFlags.length} found):
${flagLines}

💼 Corporate Speak Decoded:
${speakLines}

Salary Reality: ${analysis.salaryReality}

Decode your next job description → jdecoder.henrythegreat.com`;

    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback
      const el = document.createElement('textarea');
      el.value = text;
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      document.body.removeChild(el);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Score + Verdict Hero */}
      <div className="bg-gray-900/60 border border-gray-800 rounded-2xl p-6">
        <div className="flex flex-col sm:flex-row items-center gap-6">
          <ScoreRing score={analysis.overallScore} size={160} />
          <div className="flex-1 text-center sm:text-left">
            <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full border text-lg font-bold mb-3 ${vConfig.bg} ${vConfig.text}`}>
              <span>{vConfig.icon}</span>
              <span>{verdict}</span>
            </div>
            <div className="flex flex-wrap gap-3 justify-center sm:justify-start text-sm">
              <span className="px-3 py-1 rounded-full bg-gray-800 text-gray-300">
                🚩 {sortedFlags.length} red flags
              </span>
              {highFlags > 0 && (
                <span className="px-3 py-1 rounded-full bg-red-950/50 text-red-300 border border-red-800/40">
                  🚨 {highFlags} high severity
                </span>
              )}
              <span className="px-3 py-1 rounded-full bg-gray-800 text-gray-300">
                💬 {(analysis.corporateSpeak || []).length} phrases decoded
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Salary Reality */}
      {analysis.salaryReality && (
        <div className="bg-gray-900/40 border border-gray-800 rounded-2xl p-5">
          <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-3">
            💰 Salary Reality Check
          </h3>
          <p className="text-gray-300 leading-relaxed">{analysis.salaryReality}</p>
        </div>
      )}

      {/* Corporate Speak Decoder */}
      {(analysis.corporateSpeak || []).length > 0 && (
        <div className="bg-gray-900/40 border border-gray-800 rounded-2xl p-5">
          <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-4">
            🔍 Corporate Speak Decoded
          </h3>
          <div className="space-y-3">
            {analysis.corporateSpeak.map((item, i) => (
              <div key={i} className="flex flex-col sm:flex-row gap-2 sm:items-start">
                <div className="flex-1 bg-gray-800/60 rounded-xl px-4 py-3 border border-gray-700/50">
                  <p className="text-sm text-gray-500 uppercase tracking-wider mb-1 text-xs">They said</p>
                  <p className="text-white font-medium text-sm">&ldquo;{item.phrase}&rdquo;</p>
                </div>
                <div className="hidden sm:flex items-center text-gray-600 flex-shrink-0 mt-4">→</div>
                <div className="flex-1 bg-indigo-950/40 rounded-xl px-4 py-3 border border-indigo-800/30">
                  <p className="text-xs text-indigo-400 uppercase tracking-wider mb-1">They meant</p>
                  <p className="text-indigo-200 font-medium text-sm">{item.translation}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Red Flags */}
      {sortedFlags.length > 0 && (
        <div className="bg-gray-900/40 border border-gray-800 rounded-2xl p-5">
          <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-4">
            🚩 Red Flags ({sortedFlags.length})
          </h3>
          <div className="space-y-3">
            {sortedFlags.map((flag, i) => (
              <RedFlagCard key={i} flag={flag} index={i} />
            ))}
          </div>
        </div>
      )}

      {/* Culture Signals */}
      {(analysis.cultureSignals || []).length > 0 && (
        <div className="bg-gray-900/40 border border-gray-800 rounded-2xl p-5">
          <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-4">
            🏢 Culture Signals
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {analysis.cultureSignals.map((signal, i) => (
              <div
                key={i}
                className={`rounded-xl border p-4 ${
                  signal.type === 'positive'
                    ? 'bg-green-950/20 border-green-800/30'
                    : 'bg-red-950/20 border-red-800/30'
                }`}
              >
                <div className="flex items-center gap-2 mb-1.5">
                  <span>{signal.type === 'positive' ? '✅' : '❌'}</span>
                  <span className={`font-semibold text-sm ${signal.type === 'positive' ? 'text-green-300' : 'text-red-300'}`}>
                    {signal.signal}
                  </span>
                </div>
                <p className="text-gray-400 text-sm">{signal.explanation}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Actions */}
      <div className="flex flex-col sm:flex-row gap-3">
        <button
          onClick={handleShare}
          className="flex-1 flex items-center justify-center gap-2 py-3 px-6 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold transition-colors"
        >
          {copied ? '✅ Copied!' : '📋 Copy Shareable Summary'}
        </button>
        <button
          onClick={onReset}
          className="flex-1 flex items-center justify-center gap-2 py-3 px-6 rounded-xl bg-gray-800 hover:bg-gray-700 text-gray-300 font-semibold border border-gray-700 transition-colors"
        >
          🔄 Decode Another
        </button>
      </div>
    </div>
  );
}
