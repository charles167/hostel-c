import React, { useEffect, useState } from "react";
import { useApp } from "../context/AppContext";
import { api } from "../utils/api";
import { classifyComplaint, checkDuplicates, getConfidenceLabel } from "../utils/aiClassifier";
import { CategoryIcon, CategoryBadge, PriorityBadge, catColors } from "../components/Badge";

export default function MakeComplaint() {
  const { currentUser, complaints, submitComplaint } = useApp();
  const [text, setText] = useState("");
  const [preview, setPreview] = useState(null);
  const [submitted, setSubmitted] = useState(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [facilities, setFacilities] = useState([]);
  const [selectedFacilityId, setSelectedFacilityId] = useState("");
  const [loadingFacilities, setLoadingFacilities] = useState(false);
  const [facilityError, setFacilityError] = useState("");
  const [complaintRoom, setComplaintRoom] = useState(currentUser?.room || "");

  useEffect(() => {
    setComplaintRoom(currentUser?.room || "");
  }, [currentUser?.room]);

  useEffect(() => {
    const room = complaintRoom.trim();
    if (!currentUser?.hostel_id) {
      setFacilities([]);
      setSelectedFacilityId("");
      setFacilityError("Your profile is missing a hostel, so room facilities cannot load.");
      return;
    }
    if (!room) {
      setFacilities([]);
      setSelectedFacilityId("");
      setFacilityError("");
      return;
    }

    let cancelled = false;
    setLoadingFacilities(true);
    setFacilityError("");
    api.get(`/facilities?hostel_id=${currentUser.hostel_id}&room=${encodeURIComponent(room)}`)
      .then((items) => {
        if (cancelled) return;
        setFacilities(Array.isArray(items) ? items : []);
        setSelectedFacilityId("");
      })
      .catch(() => {
        if (!cancelled) {
          setFacilities([]);
          setSelectedFacilityId("");
          setFacilityError("Could not load facilities for this room. You can still submit a general room issue.");
        }
      })
      .finally(() => {
        if (!cancelled) setLoadingFacilities(false);
      });

    return () => {
      cancelled = true;
    };
  }, [currentUser?.hostel_id, complaintRoom]);

  const handleTextChange = (e) => {
    setText(e.target.value);
    setPreview(null);
  };

  const analyze = () => {
    if (text.trim().length < 5) return;
    setAnalyzing(true);
    setTimeout(() => {
      const classified = classifyComplaint(text);
      const dupCheck = checkDuplicates(text, complaintRoom.trim() || currentUser.room, currentUser.hostel, complaints);
      setPreview({ ...classified, ...dupCheck });
      setAnalyzing(false);
    }, 1000);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (text.trim().length < 5) return;
    if (!complaintRoom.trim()) {
      alert("Please enter the room for this complaint");
      return;
    }
    try {
      const newComplaint = await submitComplaint({
        issue: text.trim(),
        room: complaintRoom.trim(),
        facility_id: selectedFacilityId ? Number(selectedFacilityId) : undefined,
      });
      setSubmitted(newComplaint);
      setText("");
      setPreview(null);
    } catch (err) {
      alert(err.message);
    }
  };

  // ── Success Screen ──────────────────────────────────────────
  if (submitted) {
    return (
      <div className="max-w-xl mx-auto">
        <div className="bg-white/[0.04] border border-emerald-500/20 rounded-2xl p-8 text-center">
          <div className="w-16 h-16 bg-emerald-500/10 border border-emerald-500/20 rounded-full flex items-center justify-center mx-auto mb-5">
            <svg className="w-8 h-8 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 className="text-xl font-bold text-white mb-2">Ticket Submitted!</h2>
          <p className="text-white/40 text-sm mb-6">
            Your complaint has been received and routed to the right team in real-time.
          </p>

          <div className="bg-white/[0.03] border border-white/10 rounded-xl p-4 text-left space-y-3 mb-6">
            {[
              { label: "Ticket ID", value: `#${submitted.id}`, mono: true },
              { label: "Status", value: "Pending", cls: "text-amber-400 font-semibold" },
              { label: "Facility", value: submitted.facilityName || facilities.find((f) => String(f.id) === selectedFacilityId)?.name || "General room issue" },
            ].map(({ label, value, mono, cls }) => (
              <div key={label} className="flex justify-between items-start gap-3">
                <span className="text-xs text-white/40">{label}</span>
                <span className={`text-sm text-right break-words ${mono ? "font-mono text-white" : cls || "text-white/80"}`}>{value}</span>
              </div>
            ))}
            <div className="flex justify-between items-start gap-3">
              <span className="text-xs text-white/40">Category</span>
              <CategoryBadge category={submitted.category} />
            </div>
            <div className="flex justify-between items-start gap-3">
              <span className="text-xs text-white/40">Priority</span>
              <PriorityBadge priority={submitted.priority} />
            </div>
            {submitted.assignedTo && (
              <div className="flex justify-between items-start gap-3">
                <span className="text-xs text-white/40">Routed To</span>
                <span className="text-xs text-white/70 text-right break-words">{submitted.assignedTo}</span>
              </div>
            )}
          </div>

          <button
            onClick={() => {
              setSubmitted(null);
              setSelectedFacilityId("");
            }}
            className="px-6 py-2.5 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white rounded-xl text-sm font-semibold transition-all"
          >
            Report Another Issue
          </button>
        </div>
      </div>
    );
  }

  // ── Main Form ───────────────────────────────────────────────
  return (
    <div className="max-w-2xl mx-auto space-y-5">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-white">Report Facility Issue</h1>
        <p className="text-white/40 text-sm mt-1">
          Describe the problem in your room so admins can route the complaint to the right team.
        </p>
      </div>

      {/* Student context */}
      <div className="flex items-start sm:items-center gap-3 bg-violet-500/[0.08] border border-violet-500/20 rounded-xl px-4 py-3">
        <div className="w-9 h-9 bg-gradient-to-br from-violet-500 to-indigo-600 rounded-xl flex items-center justify-center font-bold text-xs text-white flex-shrink-0">
          {currentUser.avatar}
        </div>
        <div className="text-sm min-w-0">
          <p className="font-semibold text-white break-words">
            {currentUser.name}
            <span className="text-white/40 font-normal"> &middot; {currentUser.matric}</span>
          </p>
          <p className="text-white/40 text-xs">
            {currentUser.hostel} &middot; Registered room {currentUser.room || "Not set"}
          </p>
        </div>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="bg-white/[0.03] border border-white/[0.07] rounded-2xl p-4 sm:p-6 space-y-5">
        {/* Room Input */}
        <div>
          <label className="block text-[11px] font-semibold text-white/40 uppercase tracking-widest mb-2">
            Complaint Room <span className="text-red-400">*</span>
          </label>
          <input
            type="text"
            placeholder="e.g. 101, B12, Block C-4"
            value={complaintRoom}
            onChange={(e) => {
              setComplaintRoom(e.target.value);
              setPreview(null);
            }}
            className="w-full px-4 py-3 bg-white/[0.05] border border-white/[0.09] text-white placeholder-white/20 rounded-xl text-sm focus:outline-none focus:border-violet-500/60 focus:bg-white/[0.08] transition-all"
            required
          />
        </div>

        {/* Facility Select */}
        <div>
          <label className="block text-[11px] font-semibold text-white/40 uppercase tracking-widest mb-2">
            Affected Facility
          </label>
          <select
            value={selectedFacilityId}
            onChange={(e) => setSelectedFacilityId(e.target.value)}
            disabled={loadingFacilities || facilities.length === 0}
            className="w-full px-4 py-3 bg-white/[0.05] border border-white/[0.09] text-white rounded-xl text-sm focus:outline-none focus:border-violet-500/60 focus:bg-white/[0.08] transition-all disabled:opacity-60 [&>option]:bg-slate-900 [&>option]:text-white"
          >
            {loadingFacilities && <option value="">Loading room facilities...</option>}
            {!loadingFacilities && facilities.length === 0 && <option value="">No listed facility for this room</option>}
            {!loadingFacilities && facilities.length > 0 && <option value="">Not listed / general room issue</option>}
            {!loadingFacilities && facilities.map((facility) => (
              <option key={facility.id} value={facility.id}>
                {facility.name} ({facility.status})
              </option>
            ))}
          </select>
          {facilityError && (
            <p className="text-xs text-amber-300/80 mt-2">{facilityError}</p>
          )}
        </div>

        {/* Text Input */}
        <div>
          <label className="block text-[11px] font-semibold text-white/40 uppercase tracking-widest mb-2">
            Describe the issue <span className="text-red-400">*</span>
          </label>
          <textarea
            rows={5}
            placeholder="e.g. The socket near my bed is sparking every time I plug in my charger..."
            value={text}
            onChange={handleTextChange}
            className="w-full px-4 py-3 bg-white/[0.05] border border-white/[0.09] text-white placeholder-white/20 rounded-xl text-sm resize-none focus:outline-none focus:border-violet-500/60 focus:bg-white/[0.08] transition-all"
            required
          />
          <div className="flex items-center justify-between mt-1.5">
            <p className="text-[11px] text-white/25">{text.length} characters</p>
            {text.length >= 5 && !preview && (
              <p className="text-[11px] text-violet-400/70">Click &ldquo;Analyze&rdquo; below to classify with AI</p>
            )}
          </div>
        </div>

        {/* AI Analyze Button */}
        {!preview && text.length >= 5 && (
          <button
            type="button"
            onClick={analyze}
            disabled={analyzing}
            className="w-full py-3 border border-dashed border-violet-500/40 hover:border-violet-500/70 text-violet-400 hover:bg-violet-500/[0.08] rounded-xl text-sm font-medium transition-all disabled:opacity-50 flex items-center justify-center gap-2.5"
          >
            {analyzing ? (
              <>
                <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                AI is analyzing your issue...
              </>
            ) : (
              <>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
                Analyze with AI
              </>
            )}
          </button>
        )}

        {/* AI Result Panel */}
        {preview && (
          <div className="bg-white/[0.03] border border-violet-500/25 rounded-2xl p-5 space-y-4">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-lg bg-violet-500/20 flex items-center justify-center">
                  <svg className="w-3.5 h-3.5 text-violet-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                  </svg>
                </div>
                <span className="text-sm font-semibold text-white">AI Analysis Result</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-1.5 h-1.5 rounded-full bg-violet-400" />
                <span className={`text-xs font-semibold ${getConfidenceLabel(preview.confidence).color}`}>
                  {preview.confidence}% &mdash; {getConfidenceLabel(preview.confidence).label}
                </span>
              </div>
            </div>

            {/* Results grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="bg-white/[0.04] rounded-xl p-3">
                <p className="text-[10px] text-white/30 uppercase tracking-widest mb-2">Category</p>
                <CategoryBadge category={preview.category} />
              </div>
              <div className="bg-white/[0.04] rounded-xl p-3">
                <p className="text-[10px] text-white/30 uppercase tracking-widest mb-2">Priority</p>
                <PriorityBadge priority={preview.priority} />
              </div>
              <div className="sm:col-span-2 bg-white/[0.04] rounded-xl p-3">
                <p className="text-[10px] text-white/30 uppercase tracking-widest mb-2">Routed To</p>
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-lg bg-white/10 flex items-center justify-center flex-shrink-0">
                    <svg className="w-3.5 h-3.5 text-white/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                  </div>
                  <p className="text-sm text-white/80 font-medium">{preview.assignTo}</p>
                </div>
              </div>
            </div>

            {/* Extracted keywords */}
            {preview.keywords && preview.keywords.length > 0 && (
              <div>
                <p className="text-[10px] text-white/25 uppercase tracking-widest mb-2">Extracted Keywords</p>
                <div className="flex flex-wrap gap-1.5">
                  {preview.keywords.map((kw) => (
                    <span key={kw} className="text-[11px] px-2 py-0.5 bg-violet-500/10 border border-violet-500/20 text-violet-300/80 rounded-full">
                      {kw}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Duplicate warning */}
            {preview.isDuplicate && (
              <div className="flex items-start gap-2.5 bg-amber-500/10 border border-amber-500/20 rounded-xl px-3 py-2.5">
                <svg className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
                </svg>
                <p className="text-xs text-amber-400">{preview.message}</p>
              </div>
            )}

            {/* Re-analyze */}
            <button
              type="button"
              onClick={() => setPreview(null)}
              className="text-xs text-white/30 hover:text-white/60 transition-colors underline underline-offset-2"
            >
              Re-analyze with different text
            </button>
          </div>
        )}

        {/* Submit */}
        <button
          type="submit"
          disabled={text.trim().length < 5 || !complaintRoom.trim()}
          className="w-full py-3.5 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white rounded-xl font-semibold text-sm shadow-lg shadow-violet-900/30 transition-all disabled:opacity-30 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
          </svg>
          Submit Complaint
        </button>
      </form>
    </div>
  );
}
