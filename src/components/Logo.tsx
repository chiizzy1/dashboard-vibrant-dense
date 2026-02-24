import React from "react";

export function Logo({ className = "size-8", filled = true }: { className?: string; filled?: boolean }) {
  return (
    <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <defs>
        <linearGradient id="metricsGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#3b82f6" />
          <stop offset="50%" stopColor="#8b5cf6" />
          <stop offset="100%" stopColor="#f43f5e" />
        </linearGradient>
      </defs>

      {filled && <rect width="100" height="100" rx="24" fill="url(#metricsGrad)" />}

      <path
        d="M 28 68 V 45 C 28 38.925 32.925 34 39 34 C 45.075 34 50 38.925 50 45 V 68 M 50 45 C 50 38.925 54.925 34 61 34 C 67.075 34 72 38.925 72 45 V 68"
        stroke={filled ? "#ffffff" : "url(#metricsGrad)"}
        strokeWidth="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      <circle cx="28" cy="32" r="5.5" fill={filled ? "#ffffff" : "#f43f5e"} opacity={filled ? 0.9 : 1} />
    </svg>
  );
}
