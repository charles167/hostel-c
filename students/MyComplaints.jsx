import React, { useState } from "react";
import { useApp } from "../context/AppContext";
import { formatDate } from "../utils/aiClassifier";
import { StatusBadge, CategoryBadge, PriorityBadge } from "../components/Badge";

const clockIcon = "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z";
const personIcon = "M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z";
const refreshIcon = "M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15";
const docIcon = "M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z";

export default function MyComplaints() {
  const { currentUser, complaints } = useApp();
  const [filter, setFilter] = useState("All");

  const myComplaints = complaints.filter((c) => c.studentId === currentUser.id);
  const filtered = filter === "All" ? myComplaints : myComplaints.filter((c) => c.status === filter);

  const filters = [
    { label: "All",         count: myComplaints.length },
    { label: "Pending",     count: myComplaints.filter((c) => c.status === "Pending").length },
    { label: "In Progress", count: myComplaints.filter((c) => c.status === "In Progress").length },
    { label: "Resolved",    count: myComplaints.filter((c) => c.status === "Resolved").length },
  ];

  return (
    <div className="max-w-3xl mx-auto space-y-5">
      <div>
        <h1 className="text-2xl font-bold text-white">My Facility Tickets</h1>
        <p className="text-white/40 text-sm mt-1">{myComplaints.length} total tickets submitted</p>
      </div>

      {/* Filter tabs */}
      <div className="flex gap-2 flex-wrap">
        {filters.map(({ label, count }) => (
          <button
            key={label}
            onClick={() => setFilter(label)}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-medium transition-all ${
              filter === label
                ? "bg-violet-600 text-white shadow-lg shadow-violet-900/30"
                : "bg-white/[0.05] text-white/50 border border-white/[0.09] hover:bg-white/[0.09] hover:text-white/80"
            }`}
          >
            {label}
            <span className={`text-[10px] px-1.5 py-0.5 rounded-full ${
              filter === label ? "bg-white/20" : "bg-white/5"
            }`}>{count}</span>
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="bg-white/[0.03] border border-white/[0.07] rounded-2xl p-12 text-center">
          <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <svg className="w-7 h-7 text-white/20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={docIcon} />
            </svg>
          </div>
          <p className="text-white/30 text-sm">No tickets in this category.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((c) => (
            <div
              key={c.id}
              className="bg-white/[0.03] border border-white/[0.07] hover:border-white/[0.14] rounded-2xl p-5 space-y-3.5 transition-all"
            >
              {/* Top row */}
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                    <span className="text-[10px] text-white/25 font-mono">#{c.id}</span>
                    <CategoryBadge category={c.category} />
                    <PriorityBadge priority={c.priority} />
                  </div>
                  <p className="text-sm text-white/80 leading-relaxed">{c.issue}</p>
                </div>
                <div className="flex-shrink-0">
                  <StatusBadge status={c.status} />
                </div>
              </div>

              {/* Duplicate warning */}
              {c.duplicateNote && (
                <div className="flex items-start gap-2 bg-amber-500/10 border border-amber-500/20 rounded-xl px-3 py-2">
                  <svg className="w-3.5 h-3.5 text-amber-400 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
                  </svg>
                  <p className="text-xs text-amber-400">{c.duplicateNote}</p>
                </div>
              )}

              {/* Footer meta */}
              <div className="flex flex-wrap items-center gap-4 text-xs text-white/25 pt-2.5 border-t border-white/[0.05]">
                <span className="flex items-center gap-1.5">
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={clockIcon} />
                  </svg>
                  {formatDate(c.createdAt)}
                </span>
                {c.assignedTo && (
                  <span className="flex items-center gap-1.5">
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={personIcon} />
                    </svg>
                    {c.assignedTo}
                  </span>
                )}
                {c.status !== "Pending" && c.updatedAt && (
                  <span className="flex items-center gap-1.5">
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={refreshIcon} />
                    </svg>
                    Updated {formatDate(c.updatedAt)}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}