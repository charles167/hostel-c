import React from "react";
import { Link } from "react-router-dom";

const features = [
  {
    icon: "M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z",
    title: "AI Classification",
    desc: "Complaints auto-categorized and prioritized using NLP in under 2 seconds",
    color: "violet",
  },
  {
    icon: "M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6 6 0 00-4-5.659V4a2 2 0 10-4 0v1.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9",
    title: "Real-time Alerts",
    desc: "Admins receive instant notifications for every new submission",
    color: "indigo",
  },
  {
    icon: "M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6",
    title: "Smart Allocation",
    desc: "AI-powered hostel and room assignment based on level and availability",
    color: "sky",
  },
  {
    icon: "M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z",
    title: "Live Tracking",
    desc: "Students track complaint status from Pending all the way to Resolved",
    color: "emerald",
  },
  {
    icon: "M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z",
    title: "Status Notifications",
    desc: "Students are notified by email & in-app on every status change",
    color: "amber",
  },
  {
    icon: "M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z",
    title: "Secure Access",
    desc: "Role-based authentication keeps student and admin portals separate",
    color: "rose",
  },
];

const stats = [
  { value: "4", label: "Hostels Managed" },
  { value: "930+", label: "Students Housed" },
  { value: "98%", label: "Resolution Rate" },
  { value: "<2s", label: "AI Response" },
];

const colorMap = {
  violet: "bg-violet-500/10 border-violet-500/20 hover:border-violet-500/50",
  indigo: "bg-indigo-500/10 border-indigo-500/20 hover:border-indigo-500/50",
  sky: "bg-sky-500/10 border-sky-500/20 hover:border-sky-500/50",
  emerald: "bg-emerald-500/10 border-emerald-500/20 hover:border-emerald-500/50",
  amber: "bg-amber-500/10 border-amber-500/20 hover:border-amber-500/50",
  rose: "bg-rose-500/10 border-rose-500/20 hover:border-rose-500/50",
};

const iconBg = {
  violet: "bg-violet-500/15",
  indigo: "bg-indigo-500/15",
  sky: "bg-sky-500/15",
  emerald: "bg-emerald-500/15",
  amber: "bg-amber-500/15",
  rose: "bg-rose-500/15",
};

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#0a0f1e] text-white overflow-x-hidden">

      {/* NAV */}
      <nav className="sticky top-0 z-50 flex items-center justify-between px-6 md:px-12 py-4 border-b border-white/[0.06] bg-[#0a0f1e]/80 backdrop-blur-xl">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-violet-900/50">
            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
            </svg>
          </div>
          <div>
            <p className="text-sm font-bold leading-none tracking-tight">CRAWFORD HOSTEL</p>
            <p className="text-[10px] text-white/30 leading-none mt-0.5">Facilities Management</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Link to="/login/student" className="text-sm bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 transition-all px-4 py-2 rounded-xl font-semibold shadow-md shadow-violet-900/30">
            Student Login
          </Link>
        </div>
      </nav>

      {/* HERO */}
      <section className="relative flex flex-col items-center justify-center text-center px-6 pt-24 pb-20 md:pt-32 md:pb-28 overflow-hidden">
        {/* Glow orbs */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-violet-600/10 blur-[150px] rounded-full pointer-events-none" />
        <div className="absolute bottom-10 left-1/4 w-[300px] h-[200px] bg-indigo-700/10 blur-[100px] rounded-full pointer-events-none" />

        <div className="relative z-10 max-w-3xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-violet-500/10 border border-violet-500/25 text-violet-300 text-xs font-medium mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-violet-400 animate-pulse" />
            AI-Powered &middot; Real-time &middot; Intelligent
          </div>

          <h1 className="text-4xl md:text-6xl font-extrabold leading-[1.1] tracking-tight mb-5">
            Hostel Facilities
            <span className="block bg-gradient-to-r from-violet-400 via-indigo-400 to-sky-400 bg-clip-text text-transparent mt-1">
              Managed by AI
            </span>
          </h1>
          <p className="text-white/50 text-base md:text-lg max-w-xl mx-auto mb-10 leading-relaxed">
            Submit complaints, get instant AI classification, track resolution &mdash; all in one intelligent platform built for university hostels.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/login/student"
              className="group w-full sm:w-auto flex items-center gap-3.5 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white px-7 py-4 rounded-2xl font-semibold shadow-xl shadow-violet-900/40 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-2xl hover:shadow-violet-900/50"
            >
              <div className="w-9 h-9 rounded-xl bg-white/15 flex items-center justify-center flex-shrink-0">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
              <div className="text-left">
                <p className="text-sm font-bold leading-none">Student Portal</p>
                <p className="text-[11px] text-white/60 leading-none mt-0.5">Login or register</p>
              </div>
              <svg className="w-4 h-4 text-white/50 group-hover:text-white group-hover:translate-x-0.5 transition-all ml-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>


          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="border-y border-white/[0.06] bg-white/[0.015] px-6 py-7">
        <div className="max-w-3xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {stats.map(({ value, label }) => (
            <div key={label} className="group">
              <p className="text-2xl md:text-3xl font-extrabold text-white tracking-tight">{value}</p>
              <p className="text-xs text-white/35 mt-1 font-medium">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURES */}
      <section className="px-6 md:px-12 py-20 max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-violet-400 mb-3">Platform Features</p>
          <h2 className="text-2xl md:text-4xl font-extrabold tracking-tight">Everything you need in one system</h2>
          <p className="text-white/40 mt-3 text-sm max-w-md mx-auto">A complete facilities management platform designed specifically for university hostels.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {features.map(({ icon, title, desc, color }) => (
            <div key={title} className={`group bg-white/[0.03] border rounded-2xl p-5 transition-all duration-200 hover:-translate-y-0.5 cursor-default ${colorMap[color]}`}>
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-4 ${iconBg[color]}`}>
                <svg className="w-5 h-5 text-current" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d={icon} />
                </svg>
              </div>
              <p className="font-bold text-sm text-white mb-1.5">{title}</p>
              <p className="text-xs text-white/40 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="px-6 md:px-12 py-16 border-t border-white/[0.06] max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-indigo-400 mb-3">How It Works</p>
          <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight">Get help in 3 simple steps</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { step: "01", title: "Submit a Complaint", desc: "Describe your facility issue. AI instantly classifies and prioritizes it.", icon: "M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" },
            { step: "02", title: "Admin is Notified", desc: "Staff receive real-time alerts and assign the ticket to maintenance.", icon: "M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6 6 0 00-4-5.659V4a2 2 0 10-4 0v1.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" },
            { step: "03", title: "Issue Resolved", desc: "Track progress in real-time and receive a notification when done.", icon: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" },
          ].map(({ step, title, desc, icon }) => (
            <div key={step} className="relative bg-white/[0.03] border border-white/[0.07] rounded-2xl p-6 text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-gradient-to-br from-violet-600/30 to-indigo-600/30 border border-violet-500/30 mb-4">
                <svg className="w-6 h-6 text-violet-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d={icon} />
                </svg>
              </div>
              <div className="absolute top-4 right-4 text-[11px] font-bold text-white/15 font-mono">{step}</div>
              <p className="font-bold text-white text-sm mb-2">{title}</p>
              <p className="text-xs text-white/40 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA BANNER */}
      <section className="px-6 md:px-12 py-12 max-w-5xl mx-auto">
        <div className="relative bg-gradient-to-r from-violet-600/20 to-indigo-600/20 border border-violet-500/20 rounded-3xl px-8 py-10 text-center overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-violet-700/5 to-indigo-700/5" />
          <div className="absolute -top-10 -right-10 w-[200px] h-[200px] bg-violet-600/10 blur-[80px] rounded-full" />
          <div className="relative z-10">
            <h2 className="text-2xl md:text-3xl font-extrabold mb-3">Ready to get started?</h2>
            <p className="text-white/50 text-sm mb-7 max-w-sm mx-auto">Join hundreds of students managing hostel facilities smarter with AI.</p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <Link to="/register/student" className="px-6 py-3 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white rounded-xl font-semibold text-sm shadow-lg shadow-violet-900/40 transition-all hover:-translate-y-0.5">
                Register as Student
              </Link>
              <Link to="/login/student" className="px-6 py-3 bg-white/5 hover:bg-white/10 border border-white/10 text-white rounded-xl font-semibold text-sm transition-all hover:-translate-y-0.5">
                Student Login
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/[0.06] px-6 py-8 text-center">
        <div className="flex items-center justify-center gap-2 mb-3">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center">
            <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
            </svg>
          </div>
          <span className="text-sm font-bold text-white/70">CRAWFORD HOSTEL</span>
        </div>
        <p className="text-xs text-white/20">&copy; 2025 CRAWFORD HOSTEL Facilities Management. Built for university hostels.</p>
        <div className="flex items-center justify-center gap-4 mt-3">
          <Link to="/login/student" className="text-xs text-white/20 hover:text-white/50 transition-colors">Student Login</Link>
          <Link to="/register/student" className="text-xs text-white/20 hover:text-white/50 transition-colors">Register</Link>
        </div>
      </footer>

    </div>
  );
}
