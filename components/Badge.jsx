import React from "react";
import { getStatusColor, getPriorityColor } from "../utils/aiClassifier";

const catPaths = {
  Electrical: "M13 10V3L4 14h7v7l9-11h-7z",
  Plumbing:   "M12 2c2.21 0 4 1.79 4 4 0 3.5-4 8-4 8S8 9.5 8 6c0-2.21 1.79-4 4-4zm0 5.5a1.5 1.5 0 100-3 1.5 1.5 0 000 3z",
  Furniture:  "M20 9V7a2 2 0 00-2-2H6a2 2 0 00-2 2v2m16 0a2 2 0 012 2v4a2 2 0 01-2 2H4a2 2 0 01-2-2v-4a2 2 0 012-2m16 0H4m4 7v2m8-2v2",
  Structural: "M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2V9z",
  Sanitation: "M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z",
  Network:    "M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01m-7.08-7.071c3.904-3.905 10.236-3.905 14.141 0M1.394 9.393c5.857-5.857 15.355-5.857 21.213 0",
  General:    "M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z",
};

export const catColors = {
  Electrical: { text: "text-yellow-400", badge: "text-yellow-400 bg-yellow-500/10 border-yellow-500/20", bg: "bg-yellow-500/10 border-yellow-500/20" },
  Plumbing:   { text: "text-blue-400",   badge: "text-blue-400 bg-blue-500/10 border-blue-500/20",       bg: "bg-blue-500/10 border-blue-500/20"   },
  Furniture:  { text: "text-orange-400", badge: "text-orange-400 bg-orange-500/10 border-orange-500/20", bg: "bg-orange-500/10 border-orange-500/20"},
  Structural: { text: "text-red-400",    badge: "text-red-400 bg-red-500/10 border-red-500/20",           bg: "bg-red-500/10 border-red-500/20"     },
  Sanitation: { text: "text-emerald-400",badge: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",bg:"bg-emerald-500/10 border-emerald-500/20"},
  Network:    { text: "text-violet-400", badge: "text-violet-400 bg-violet-500/10 border-violet-500/20", bg: "bg-violet-500/10 border-violet-500/20"},
  General:    { text: "text-white/50",   badge: "text-white/50 bg-white/5 border-white/10",               bg: "bg-white/5 border-white/10"          },
};

export function CategoryIcon({ category, className = "w-4 h-4" }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={catPaths[category] || catPaths.General} />
    </svg>
  );
}

export function StatusBadge({ status }) {
  const c = getStatusColor(status);
  const dot =
    status === "Pending"     ? "bg-amber-400" :
    status === "In Progress" ? "bg-blue-400 animate-pulse" : "bg-emerald-400";
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold border ${c.bg} ${c.text} ${c.border}`}>
      <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${dot}`} />
      {status}
    </span>
  );
}

export function PriorityBadge({ priority }) {
  const c = getPriorityColor(priority);
  return (
    <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs font-semibold border ${c.bg} ${c.text} ${c.border}`}>
      <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${c.dot}`} />
      {priority}
    </span>
  );
}

export function CategoryBadge({ category }) {
  const c = catColors[category] || catColors.General;
  return (
    <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs font-semibold border ${c.badge}`}>
      <CategoryIcon category={category} className="w-3 h-3" />
      {category}
    </span>
  );
}

export function NotifBadge({ count }) {
  if (!count) return null;
  return (
    <span className="absolute -top-1 -right-1 flex items-center justify-center w-4 h-4 text-[10px] font-bold text-white bg-red-500 rounded-full">
      {count > 9 ? "9+" : count}
    </span>
  );
}