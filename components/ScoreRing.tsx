'use client';

import { useEffect, useState } from 'react';

interface ScoreRingProps {
  score: number;
  size?: number;
}

export default function ScoreRing({ score, size = 160 }: ScoreRingProps) {
  const [animatedScore, setAnimatedScore] = useState(0);
  const [animatedDash, setAnimatedDash] = useState(0);

  const radius = (size - 20) / 2;
  const circumference = 2 * Math.PI * radius;
  const center = size / 2;

  const getColor = (s: number) => {
    if (s >= 70) return '#22c55e'; // green-500
    if (s >= 40) return '#eab308'; // yellow-500
    return '#ef4444'; // red-500
  };

  const getBgColor = (s: number) => {
    if (s >= 70) return 'rgba(34,197,94,0.1)';
    if (s >= 40) return 'rgba(234,179,8,0.1)';
    return 'rgba(239,68,68,0.1)';
  };

  useEffect(() => {
    const duration = 1200;
    const steps = 60;
    const interval = duration / steps;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      const progress = Math.min(step / steps, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(eased * score);
      setAnimatedScore(current);
      setAnimatedDash(circumference - (eased * score / 100) * circumference);

      if (step >= steps) clearInterval(timer);
    }, interval);

    return () => clearInterval(timer);
  }, [score, circumference]);

  const color = getColor(score);
  const bgColor = getBgColor(score);

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative" style={{ width: size, height: size }}>
        {/* Background circle */}
        <svg width={size} height={size} className="absolute top-0 left-0">
          <circle
            cx={center}
            cy={center}
            r={radius}
            fill="none"
            stroke="#1f2937"
            strokeWidth="10"
          />
        </svg>
        {/* Animated progress circle */}
        <svg
          width={size}
          height={size}
          className="absolute top-0 left-0"
          style={{ transform: 'rotate(-90deg)' }}
        >
          <circle
            cx={center}
            cy={center}
            r={radius}
            fill="none"
            stroke={color}
            strokeWidth="10"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={animatedDash}
            style={{ transition: 'stroke-dashoffset 0.05s ease' }}
          />
        </svg>
        {/* Score text */}
        <div
          className="absolute inset-0 flex flex-col items-center justify-center rounded-full"
          style={{ background: bgColor }}
        >
          <span
            className="font-bold leading-none"
            style={{ fontSize: size * 0.28, color }}
          >
            {animatedScore}
          </span>
          <span className="text-gray-400 text-xs mt-1">/ 100</span>
        </div>
      </div>
      <div className="text-center">
        <p className="text-xs text-gray-500 uppercase tracking-widest">Job Score</p>
      </div>
    </div>
  );
}
