import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useApp } from "../context/AppContext";

export default function StudentLogin() {
  const [matric, setMatric] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { loginStudent } = useApp();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    const result = await loginStudent(matric.trim(), password);
    setLoading(false);
    if (result.success) navigate("/student");
    else setError(result.error);
  };

  return (
    <div className="min-h-screen bg-[#0a0f1e] flex items-center justify-center p-6 relative overflow-hidden">
      {/* Background glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-violet-600/15 blur-[140px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[300px] h-[300px] bg-indigo-700/10 blur-[100px] rounded-full pointer-events-none" />

      <div className="relative z-10 w-full max-w-md">
        {/* Back link */}
        <Link to="/login/admin" className="inline-flex items-center gap-1.5 text-white/40 hover:text-white/70 text-sm mb-8 transition-colors group">
          <svg className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Admin login
        </Link>

        {/* Card */}
        <div className="bg-white/[0.04] border border-white/10 rounded-3xl p-8 backdrop-blur-sm shadow-2xl shadow-black/40">
          {/* Header */}
          <div className="flex items-center gap-4 mb-8">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-violet-900/50">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </div>
            <div>
              <h2 className="text-xl font-bold text-white leading-tight">Student Login</h2>
              <p className="text-white/40 text-xs mt-0.5">Access your dashboard</p>
            </div>
          </div>

          {/* Error */}
          {error && (
            <div className="mb-5 flex items-center gap-2.5 p-3.5 bg-red-500/10 border border-red-500/20 rounded-xl text-sm text-red-400">
              <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
              </svg>
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-[11px] font-semibold text-white/40 uppercase tracking-widest mb-2">Matric Number</label>
              <input
                type="text"
                placeholder="e.g. CSC/2020/123"
                value={matric}
                onChange={(e) => setMatric(e.target.value)}
                className="w-full px-4 py-3 bg-white/[0.05] border border-white/[0.09] text-white placeholder-white/20 rounded-xl text-sm focus:outline-none focus:border-violet-500/60 focus:bg-white/[0.08] transition-all"
                required
              />
            </div>
            <div>
              <label className="block text-[11px] font-semibold text-white/40 uppercase tracking-widest mb-2">Password</label>
              <input
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 bg-white/[0.05] border border-white/[0.09] text-white placeholder-white/20 rounded-xl text-sm focus:outline-none focus:border-violet-500/60 focus:bg-white/[0.08] transition-all"
                required
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white rounded-xl font-semibold text-sm shadow-lg shadow-violet-900/40 transition-all disabled:opacity-50 mt-2 flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  Verifying...
                </>
              ) : (
                "Login"
              )}
            </button>
          </form>

          {/* Demo hint */}
          <div className="mt-5 p-4 bg-violet-500/[0.06] border border-violet-500/20 rounded-xl">
            <p className="text-[11px] text-violet-300/80 font-semibold mb-1.5 uppercase tracking-wide">Demo Credentials</p>
            <p className="text-[11px] text-white/40">Matric: <span className="text-white/60 font-mono">CSC/2020/123</span> | Password: <span className="text-white/60 font-mono">password</span></p>
            <button
              onClick={() => { setMatric("CSC/2020/123"); setPassword("password"); setError(""); }}
              className="mt-2 text-[11px] text-violet-400 hover:text-violet-300 font-medium transition-colors"
            >
              Auto-fill demo &rarr;
            </button>
          </div>

          <p className="text-center text-xs text-white/30 mt-5">
            No account?{" "}
            <Link to="/register/student" className="text-violet-400 hover:text-violet-300 font-medium transition-colors">Register here</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
