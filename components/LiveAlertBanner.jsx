import React from "react";
import { useApp } from "../context/AppContext";
import { CategoryIcon } from "./Badge";

export default function LiveAlertBanner() {
  const { liveAlert, userRole } = useApp();

  if (!liveAlert || userRole !== "admin") return null;

  const priorityCls =
    liveAlert.priority === "High"   ? "bg-red-500/10 border-red-500/20 text-red-400" :
    liveAlert.priority === "Medium" ? "bg-amber-500/10 border-amber-500/20 text-amber-400" :
                                      "bg-emerald-500/10 border-emerald-500/20 text-emerald-400";

  return (
    <div className="flex flex-wrap items-start gap-2 sm:gap-3 bg-red-500/[0.07] border-b border-red-500/20 px-4 sm:px-6 py-3">
      {/* Alert icon */}
      <div className="flex-shrink-0 w-6 h-6 rounded-full bg-red-500/20 flex items-center justify-center mt-0.5">
        <svg className="w-3.5 h-3.5 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
            d="M12 9v2m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
        </svg>
      </div>

      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold text-red-400">New Facility Ticket &mdash; Live Alert</p>
        <p className="text-xs text-white/40 truncate mt-0.5">
          <span className="text-white/60">{liveAlert.studentName}</span>
          {" "}({liveAlert.matric}) &middot; {liveAlert.hostel}, Room {liveAlert.room} &middot; &ldquo;{liveAlert.issue}&rdquo;
        </p>
      </div>

      <div className="flex items-center gap-2 flex-wrap">
        <span className="inline-flex items-center gap-1.5 text-xs bg-white/[0.05] border border-white/10 text-white/60 px-2.5 py-0.5 rounded-full">
          <CategoryIcon category={liveAlert.category} className="w-3 h-3" />
          {liveAlert.category}
        </span>
        <span className={`text-xs px-2 py-0.5 rounded-full border font-semibold ${priorityCls}`}>
          {liveAlert.priority}
        </span>
      </div>
    </div>
  );
}