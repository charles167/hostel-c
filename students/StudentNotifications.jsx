import React from "react";
import { useApp } from "../context/AppContext";
import { formatDate } from "../utils/aiClassifier";

const bellPath = "M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9";

const typeConfig = {
  success: {
    bg: "bg-emerald-500/[0.08] border-emerald-500/20",
    iconBg: "bg-emerald-500/20",
    iconColor: "text-emerald-400",
    text: "text-emerald-400",
    iconPath: "M5 13l4 4L19 7",
  },
  info: {
    bg: "bg-blue-500/[0.08] border-blue-500/20",
    iconBg: "bg-blue-500/20",
    iconColor: "text-blue-400",
    text: "text-blue-400",
    iconPath: "M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
  },
  error: {
    bg: "bg-red-500/[0.08] border-red-500/20",
    iconBg: "bg-red-500/20",
    iconColor: "text-red-400",
    text: "text-red-400",
    iconPath: "M6 18L18 6M6 6l12 12",
  },
};

export default function StudentNotifications() {
  const { currentUser, notifications, markNotificationRead, markAllRead } = useApp();
  const myNotifs = notifications[currentUser.id] || [];
  const unread = myNotifs.filter((n) => !n.read).length;

  return (
    <div className="max-w-2xl mx-auto space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Notifications</h1>
          <p className="text-white/40 text-sm mt-1">
            {unread > 0 ? `${unread} unread update${unread > 1 ? "s" : ""}` : "All caught up"}
          </p>
        </div>
        {unread > 0 && (
          <button
            onClick={() => markAllRead(currentUser.id)}
            className="text-xs text-violet-400 hover:text-violet-300 border border-violet-500/30 hover:border-violet-500/50 px-3 py-1.5 rounded-xl transition-all"
          >
            Mark all read
          </button>
        )}
      </div>

      {/* Empty state */}
      {myNotifs.length === 0 ? (
        <div className="bg-white/[0.03] border border-white/[0.07] rounded-2xl p-12 text-center">
          <div className="w-14 h-14 bg-white/[0.05] rounded-2xl flex items-center justify-center mx-auto mb-4">
            <svg className="w-7 h-7 text-white/20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={bellPath} />
            </svg>
          </div>
          <p className="text-white/30 text-sm">No notifications yet.</p>
          <p className="text-white/20 text-xs mt-1">You will be notified when your tickets are updated.</p>
        </div>
      ) : (
        <div className="space-y-2.5">
          {myNotifs.map((n) => {
            const cfg = typeConfig[n.type] || typeConfig.info;
            return (
              <div
                key={n.id}
                onClick={() => markNotificationRead(currentUser.id, n.id)}
                className={`rounded-xl border p-4 cursor-pointer transition-all ${
                  n.read
                    ? "bg-white/[0.02] border-white/[0.07] opacity-50 hover:opacity-70"
                    : cfg.bg
                }`}
              >
                <div className="flex items-start gap-3">
                  <div className={`w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 ${
                    n.read ? "bg-white/10" : cfg.iconBg
                  }`}>
                    <svg className={`w-4 h-4 ${n.read ? "text-white/30" : cfg.iconColor}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={cfg.iconPath} />
                    </svg>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className={`text-sm font-medium ${n.read ? "text-white/50" : "text-white/90"}`}>
                      {n.message}
                    </p>
                    <p className="text-xs text-white/25 mt-1">{formatDate(n.time)}</p>
                  </div>
                  {!n.read && (
                    <span className="w-2 h-2 bg-violet-500 rounded-full flex-shrink-0 mt-1.5" />
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}