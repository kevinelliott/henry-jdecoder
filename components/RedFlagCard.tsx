'use client';

interface RedFlag {
  signal: string;
  explanation: string;
  severity: 'high' | 'medium' | 'low';
}

interface RedFlagCardProps {
  flag: RedFlag;
  index: number;
}

const severityConfig = {
  high: {
    icon: '🚨',
    label: 'HIGH',
    bg: 'bg-red-950/40',
    border: 'border-red-800/50',
    badge: 'bg-red-900/60 text-red-300 border border-red-700/50',
    text: 'text-red-300',
  },
  medium: {
    icon: '⚠️',
    label: 'MEDIUM',
    bg: 'bg-yellow-950/30',
    border: 'border-yellow-800/40',
    badge: 'bg-yellow-900/40 text-yellow-300 border border-yellow-700/50',
    text: 'text-yellow-300',
  },
  low: {
    icon: '📌',
    label: 'LOW',
    bg: 'bg-blue-950/30',
    border: 'border-blue-800/40',
    badge: 'bg-blue-900/40 text-blue-300 border border-blue-700/50',
    text: 'text-blue-300',
  },
};

export default function RedFlagCard({ flag, index }: RedFlagCardProps) {
  const config = severityConfig[flag.severity] || severityConfig.medium;

  return (
    <div
      className={`rounded-xl border p-4 ${config.bg} ${config.border} animate-fadeIn`}
      style={{ animationDelay: `${index * 80}ms` }}
    >
      <div className="flex items-start gap-3">
        <span className="text-xl flex-shrink-0 mt-0.5">{config.icon}</span>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1.5 flex-wrap">
            <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${config.badge}`}>
              {config.label}
            </span>
            <span className={`font-semibold text-sm ${config.text}`}>
              &ldquo;{flag.signal}&rdquo;
            </span>
          </div>
          <p className="text-gray-400 text-sm leading-relaxed">{flag.explanation}</p>
        </div>
      </div>
    </div>
  );
}
