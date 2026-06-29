import React from "react";
import { Link } from "react-router-dom";
import { useApp } from "../context/AppContext";
import { StatusBadge, CategoryIcon, CategoryBadge, catColors } from "../components/Badge";
import { formatDate, timeAgo } from "../utils/aiClassifier";

const categories = ["Electrical","Plumbing","Furniture","Structural","Sanitation","Network"];

export default function StudentDashboard() {
  const { currentUser, complaints, notifications } = useApp();
  const myComplaints = complaints.filter((c) => c.studentId === currentUser.id);
  const unread = (notifications[currentUser.id] || []).filter((n) => !n.read).length;

  const stats = {
    total:      myComplaints.length,
    pending:    myComplaints.filter((c) => c.status === "Pending").length,
    inProgress: myComplaints.filter((c) => c.status === "In Progress").length,
    resolved:   myComplaints.filter((c) => c.status === "Resolved").length,
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto">

      {/* ── Welcome Hero ── */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-violet-600/25 via-indigo-600/15 to-transparent border border-violet-500/20 p-6">
        <div className="absolute -top-8 -right-8 w-48 h-48 bg-violet-500/10 blur-3xl rounded-full pointer-events-none" />
        <div className="relative flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center text-lg font-bold text-white shadow-lg shadow-violet-900/50 flex-shrink-0">
            {currentUser.avatar}
          </div>
          <div className="flex-1 min-w-0">
            <h1 className="text-xl font-bold text-white leading-tight">
              Welcome back, {currentUser.name.split(" ")[0]}
            </h1>
            <p className="text-white/50 text-sm mt-0.5">{currentUser.matric} &middot; Level {currentUser.level}</p>
            <div className="flex items-center gap-2 mt-2.5 flex-wrap">
              {[
                { label: currentUser.hostel,        icon: "M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" },
                { label: `Room ${currentUser.room}`, icon: "M8 14v3m4-3v3m4-3v3M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4V10z" },
                { label: `Level ${currentUser.level}`, icon: "M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422A12.083 12.083 0 0118.5 16.5c0 1.657-2.91 3-6.5 3s-6.5-1.343-6.5-3c0-2.11.534-4.105 1.48-5.922L12 14z" },
              ].map(({ label, icon }) => (
                <span key={label} className="inline-flex items-center gap-1.5 text-xs bg-white/[0.08] text-white/60 px-2.5 py-1 rounded-full">
                  <svg className="w-3 h-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={icon} />
                  </svg>
                  {label}
                </span>
              ))}
            </div>
          </div>
          {stats.pending > 0 && (
            <div className="flex-shrink-0 text-right hidden sm:block">
              <div className="inline-flex items-center gap-1.5 bg-amber-500/10 border border-amber-500/20 rounded-xl px-3 py-2">
                <span className="w-1.5 h-1.5 bg-amber-400 rounded-full animate-pulse" />
                <span className="text-amber-400 text-xs font-semibold">{stats.pending} Pending</span>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* ── Stats ── */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          { label: "Total Tickets",  value: stats.total,      color: "text-white",         border: "border-white/10",         icon: "M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" },
          { label: "Pending",        value: stats.pending,    color: "text-amber-400",     border: "border-amber-500/20",     icon: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" },
          { label: "In Progress",    value: stats.inProgress, color: "text-blue-400",      border: "border-blue-500/20",      icon: "M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" },
          { label: "Resolved",       value: stats.resolved,   color: "text-emerald-400",   border: "border-emerald-500/20",   icon: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" },
        ].map((s) => (
          <div key={s.label} className={`bg-white/[0.04] border ${s.border} rounded-2xl p-4`}>
            <svg className={`w-5 h-5 mb-2 ${s.color} opacity-70`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d={s.icon} />
            </svg>
            <p className={`text-2xl font-bold ${s.color}`}>{s.value}</p>
            <p className="text-white/35 text-xs mt-0.5">{s.label}</p>
          </div>
        ))}
      </div>

      {/* ── Quick Actions ── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <Link to="/student/complaint"
          className="group flex items-center gap-4 bg-gradient-to-r from-violet-600/20 to-indigo-600/10 hover:from-violet-600/30 hover:to-indigo-600/20 border border-violet-500/20 hover:border-violet-500/40 rounded-2xl p-5 transition-all">
          <div className="w-11 h-11 bg-violet-500/20 rounded-xl flex items-center justify-center flex-shrink-0">
            <svg className="w-5 h-5 text-violet-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
          </div>
          <div className="flex-1">
            <p className="font-semibold text-white text-sm">Report Facility Issue</p>
            <p className="text-white/40 text-xs mt-0.5">AI classifies &amp; routes instantly</p>
          </div>
          <svg className="w-4 h-4 text-violet-400/40 group-hover:text-violet-400 group-hover:translate-x-0.5 transition-all" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </Link>

        <Link to="/student/notifications"
          className="group flex items-center gap-4 bg-white/[0.04] hover:bg-white/[0.07] border border-white/10 hover:border-white/20 rounded-2xl p-5 transition-all">
          <div className="w-11 h-11 bg-white/5 rounded-xl flex items-center justify-center flex-shrink-0 relative">
            <svg className="w-5 h-5 text-white/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
            </svg>
            {unread > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white text-[9px] font-bold rounded-full flex items-center justify-center">{unread}</span>
            )}
          </div>
          <div className="flex-1">
            <p className="font-semibold text-white text-sm">Notifications</p>
            <p className="text-white/40 text-xs mt-0.5">
              {unread > 0 ? `${unread} unread update${unread > 1 ? "s" : ""}` : "All caught up"}
            </p>
          </div>
          <svg className="w-4 h-4 text-white/20 group-hover:text-white/50 group-hover:translate-x-0.5 transition-all" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </Link>
      </div>

      {/* ── Main Grid ── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">

        {/* Recent Tickets */}
        <div className="lg:col-span-2 bg-white/[0.03] border border-white/[0.07] rounded-2xl overflow-hidden">
          <div className="px-5 py-4 border-b border-white/[0.07] flex items-center justify-between">
            <div>
              <h2 className="text-sm font-semibold text-white">Recent Facility Tickets</h2>
              <p className="text-white/30 text-xs mt-0.5">Your latest reported issues</p>
            </div>
            <Link to="/student/my-complaints" className="text-xs text-violet-400 hover:text-violet-300 transition-colors flex items-center gap-1">
              View all
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>

          {myComplaints.length === 0 ? (
            <div className="p-12 text-center">
              <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <svg className="w-7 h-7 text-white/20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <p className="text-white/30 text-sm">No facility tickets yet.</p>
              <Link to="/student/complaint" className="inline-flex items-center gap-1 mt-3 text-xs text-violet-400 hover:text-violet-300 transition-colors">
                Report your first issue
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
          ) : (
            <div className="divide-y divide-white/[0.05]">
              {myComplaints.slice(0, 5).map((c) => (
                <div key={c.id} className="px-5 py-3.5 flex items-start gap-3 hover:bg-white/[0.02] transition-colors">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5 ${(catColors[c.category] || catColors.General).bg}`}>
                    <CategoryIcon category={c.category} className={`w-4 h-4 ${(catColors[c.category] || catColors.General).text}`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-0.5">
                      <span className="text-[10px] text-white/25 font-mono">#{c.id}</span>
                      <span className="text-[10px] text-white/40">{c.category}</span>
                    </div>
                    <p className="text-sm text-white/80 truncate">{c.issue}</p>
                    <p className="text-xs text-white/25 mt-0.5">{timeAgo(c.createdAt)}</p>
                  </div>
                  <StatusBadge status={c.status} />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Facility Categories */}
        <div className="bg-white/[0.03] border border-white/[0.07] rounded-2xl overflow-hidden">
          <div className="px-5 py-4 border-b border-white/[0.07]">
            <h2 className="text-sm font-semibold text-white">Facility Categories</h2>
            <p className="text-white/30 text-xs mt-0.5">Your tickets by type</p>
          </div>
          <div className="p-4 space-y-2">
            {categories.map((cat) => {
              const count = myComplaints.filter((c) => c.category === cat).length;
              const cc = catColors[cat];
              return (
                <div key={cat} className={`flex items-center gap-3 border ${cc.bg} rounded-xl px-3 py-2.5`}>
                  <CategoryIcon category={cat} className={`w-4 h-4 ${cc.text} flex-shrink-0`} />
                  <span className={`text-xs font-medium ${cc.text} flex-1`}>{cat}</span>
                  <span className={`text-xs font-bold ${cc.text} w-5 text-right`}>{count}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
