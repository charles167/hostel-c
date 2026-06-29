import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { api } from "../utils/api";

const STEPS = ["Personal Info", "Hostel & Room", "Set Password"];

const inputCls = "w-full px-4 py-3 bg-white/[0.05] border border-white/[0.09] text-white placeholder-white/20 rounded-xl text-sm focus:outline-none focus:border-violet-500/60 focus:bg-white/[0.08] transition-all";
const labelCls = "block text-[11px] font-semibold text-white/40 uppercase tracking-widest mb-2";

export default function StudentRegister() {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({
    name: "",
    matric: "",
    email: "",
    gender: "Male",
    level: "100",
    hostel_id: "",
    room: "",
    password: "",
    confirm: "",
  });
  const [hostels, setHostels] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  const selectedHostel = hostels.find((h) => String(h.id) === String(form.hostel_id));

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const handleStep1 = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const allHostels = await api.get("/hostels");
      const matchingHostels = allHostels.filter((h) => h.type === form.gender);
      setHostels(matchingHostels);
      setForm((f) => ({
        ...f,
        hostel_id: matchingHostels.some((h) => String(h.id) === String(f.hostel_id))
          ? f.hostel_id
          : matchingHostels[0]?.id || "",
      }));
      setStep(1);
    } catch (err) {
      setError(err.message || "Failed to load hostels");
    } finally {
      setLoading(false);
    }
  };

  const handleStep2 = (e) => {
    e.preventDefault();
    if (!form.hostel_id) {
      setError("Please select your hostel");
      return;
    }
    if (!form.room.trim()) {
      setError("Please enter your room number");
      return;
    }
    setError("");
    setStep(2);
  };

  const handleStep3 = async (e) => {
    e.preventDefault();
    if (form.password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }
    if (form.password !== form.confirm) {
      setError("Passwords do not match");
      return;
    }

    setError("");
    setLoading(true);
    try {
      await api.post("/auth/student/register", {
        name: form.name.trim(),
        matric: form.matric.trim(),
        gender: form.gender,
        level: form.level,
        hostel_id: Number(form.hostel_id),
        room: form.room.trim(),
        email: form.email.trim(),
        password: form.password,
      });
      setDone(true);
      setTimeout(() => navigate("/login/student"), 2200);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (done) {
    return (
      <div className="min-h-screen bg-[#0a0f1e] flex items-center justify-center p-6">
        <div className="text-center">
          <div className="w-20 h-20 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center mx-auto mb-5">
            <svg className="w-9 h-9 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">Registration Complete</h2>
          <p className="text-white/40 text-sm">
            Your complaint profile is linked to <span className="text-white/70 font-semibold">{selectedHostel?.name}</span>
          </p>
          <p className="text-white/40 text-sm">
            Room <span className="text-white/70 font-semibold">{form.room.trim()}</span>
          </p>
          <p className="text-white/25 text-xs mt-3">Redirecting to login...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0a0f1e] flex items-center justify-center p-6 relative overflow-hidden">
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-violet-600/15 blur-[140px] rounded-full pointer-events-none" />

      <div className="relative z-10 w-full max-w-md">
        <Link to="/login/student" className="inline-flex items-center gap-1.5 text-white/40 hover:text-white/70 text-sm mb-8 transition-colors group">
          <svg className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to login
        </Link>

        <div className="flex items-center mb-7">
          {STEPS.map((s, i) => (
            <React.Fragment key={s}>
              <div className="flex items-center gap-2">
                <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all ${i < step ? "bg-violet-600 text-white" : i === step ? "border-2 border-violet-500 text-violet-400" : "border border-white/15 text-white/25"}`}>
                  {i < step ? (
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                  ) : i + 1}
                </div>
                <span className={`text-xs hidden sm:block transition-colors ${i <= step ? "text-white/70" : "text-white/20"}`}>{s}</span>
              </div>
              {i < STEPS.length - 1 && <div className={`flex-1 h-px mx-3 transition-colors ${i < step ? "bg-violet-600" : "bg-white/10"}`} />}
            </React.Fragment>
          ))}
        </div>

        <div className="bg-white/[0.04] border border-white/10 rounded-2xl p-8 backdrop-blur-sm shadow-2xl shadow-black/40">
          <div className="flex items-center gap-4 mb-7">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-violet-900/50">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
              </svg>
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">Create Account</h2>
              <p className="text-white/40 text-xs mt-0.5">{STEPS[step]}</p>
            </div>
          </div>

          {error && (
            <div className="flex items-center gap-2.5 p-3.5 bg-red-500/10 border border-red-500/20 rounded-xl text-sm text-red-400 mb-4">
              <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
              </svg>
              {error}
            </div>
          )}

          {step === 0 && (
            <form onSubmit={handleStep1} className="space-y-4">
              <div>
                <label className={labelCls}>Full Name</label>
                <input type="text" name="name" placeholder="e.g. Amina Yusuf" value={form.name} onChange={handleChange} className={inputCls} required />
              </div>
              <div>
                <label className={labelCls}>Matric Number</label>
                <input type="text" name="matric" placeholder="e.g. CSC/2020/123" value={form.matric} onChange={handleChange} className={inputCls} required />
              </div>
              <div>
                <label className={labelCls}>Email Address</label>
                <input type="email" name="email" placeholder="you@student.edu" value={form.email} onChange={handleChange} className={inputCls} required />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className={labelCls}>Gender</label>
                  <select name="gender" value={form.gender} onChange={handleChange} className={inputCls}>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                  </select>
                </div>
                <div>
                  <label className={labelCls}>Level</label>
                  <select name="level" value={form.level} onChange={handleChange} className={inputCls}>
                    {["100", "200", "300", "400", "500"].map((l) => <option key={l} value={l}>{l}</option>)}
                  </select>
                </div>
              </div>
              <button type="submit" disabled={loading}
                className="w-full py-3.5 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white rounded-xl font-semibold text-sm shadow-lg shadow-violet-900/40 transition-all disabled:opacity-60 mt-1 flex items-center justify-center gap-2">
                {loading ? "Loading hostels..." : "Continue"}
              </button>
            </form>
          )}

          {step === 1 && (
            <form onSubmit={handleStep2} className="space-y-4">
              <div>
                <label className={labelCls}>Hostel</label>
                <select name="hostel_id" value={form.hostel_id} onChange={handleChange} className={inputCls} required>
                  <option value="">Choose your hostel...</option>
                  {hostels.map((h) => (
                    <option key={h.id} value={h.id}>
                      {h.name} ({h.type})
                    </option>
                  ))}
                </select>
                {hostels.length === 0 && (
                  <p className="text-xs text-amber-300/80 mt-2">No {form.gender.toLowerCase()} hostel is available yet. Please contact the hostel office.</p>
                )}
              </div>

              <div>
                <label className={labelCls}>Room Number</label>
                <input
                  type="text"
                  name="room"
                  placeholder="e.g. 101, B12, Block C-4"
                  value={form.room}
                  onChange={handleChange}
                  className={inputCls}
                  required
                />
                <p className="text-xs text-white/30 mt-2">Enter the room where your complaints should be tracked.</p>
              </div>

              <button type="submit" disabled={loading || !form.hostel_id || !form.room.trim()}
                className="w-full py-3.5 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-600 text-white rounded-xl font-semibold text-sm shadow-lg shadow-violet-900/40 transition-all disabled:opacity-60 flex items-center justify-center gap-2">
                Continue to Password
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </form>
          )}

          {step === 2 && (
            <form onSubmit={handleStep3} className="space-y-4">
              <div className="bg-white/[0.03] border border-white/[0.08] rounded-xl p-3 space-y-2 mb-4">
                <div className="flex items-center justify-between text-xs gap-3">
                  <span className="text-white/40">Hostel:</span>
                  <span className="text-white font-semibold text-right">{selectedHostel?.name}</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-white/40">Room:</span>
                  <span className="text-white font-semibold">{form.room.trim()}</span>
                </div>
              </div>

              <div>
                <label className={labelCls}>Password</label>
                <input type="password" name="password" placeholder="Min 6 characters" value={form.password} onChange={handleChange} className={inputCls} required />
              </div>
              <div>
                <label className={labelCls}>Confirm Password</label>
                <input type="password" name="confirm" placeholder="Repeat password" value={form.confirm} onChange={handleChange} className={inputCls} required />
              </div>
              <button type="submit" disabled={loading}
                className="w-full py-3.5 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-600 text-white rounded-xl font-semibold text-sm shadow-lg shadow-violet-900/40 transition-all disabled:opacity-60 mt-1">
                {loading ? "Completing..." : "Complete Registration"}
              </button>
            </form>
          )}

          <p className="text-center text-xs text-white/30 mt-5">
            Already have an account?{" "}
            <Link to="/login/student" className="text-violet-400 hover:text-violet-300 font-medium transition-colors">Login here</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
