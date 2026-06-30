import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import { api, normalizeComplaint, normalizeNotification } from "../utils/api";

const AppContext = createContext(null);

// ── Student-only context ──────────────────────────────────────
// This app (client/) is for students only.
// Admin functionality lives exclusively in admin/context/AppContext.jsx

function readStoredStudentSession() {
  if (typeof window === "undefined") return null;

  const storedToken = window.localStorage.getItem("token");
  const storedUser  = window.localStorage.getItem("user");
  const storedRole  = window.localStorage.getItem("role");

  if (!storedToken || !storedUser || storedRole !== "student") return null;

  try {
    return { token: storedToken, user: JSON.parse(storedUser) };
  } catch {
    window.localStorage.removeItem("token");
    window.localStorage.removeItem("user");
    window.localStorage.removeItem("role");
    return null;
  }
}

export function AppProvider({ children }) {
  const [storedSession] = useState(readStoredStudentSession);
  const [currentUser, setCurrentUser] = useState(storedSession?.user ?? null);
  const [userRole, setUserRole]       = useState(storedSession ? "student" : null); // always 'student'
  const [token, setToken]             = useState(storedSession?.token ?? null);
  const [complaints, setComplaints]   = useState([]);
  const [notifications, setNotifications] = useState({}); // { [studentId]: [...] }
  const [hostels, setHostels]         = useState([]);
  const [liveAlert, setLiveAlert]     = useState(null);

  // ── Load student data after login ─────────────────────────
  const loadStudentData = useCallback(async (userId) => {
    try {
      const [complaintsRaw, notifsRaw, hostelsRaw] = await Promise.all([
        api.get("/complaints"),
        api.get("/notifications"),
        api.get("/hostels"),
      ]);
      setComplaints(complaintsRaw.map(normalizeComplaint));
      setNotifications({ [userId]: notifsRaw.map(normalizeNotification) });
      setHostels(hostelsRaw);
    } catch { /* non-critical */ }
  }, []);

  // ── Load data for restored and newly-created sessions ─────
  useEffect(() => {
    if (currentUser && userRole === "student") {
      loadStudentData(currentUser.id);
    }
  }, [currentUser, userRole, loadStudentData]);

  // ── Auth ──────────────────────────────────────────────────
  const loginStudent = async (matric, password) => {
    try {
      const { token: t, user } = await api.post("/auth/student/login", { matric, password });
      const normalUser = { ...user, hostel: user.hostel_name ?? user.hostel };
      localStorage.setItem("token", t);
      localStorage.setItem("user",  JSON.stringify(normalUser));
      localStorage.setItem("role",  "student");
      setToken(t);
      setCurrentUser(normalUser);
      setUserRole("student");
      return { success: true };
    } catch (err) {
      return { success: false, error: err.message };
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.removeItem("role");
    setToken(null);
    setCurrentUser(null);
    setUserRole(null);
    setComplaints([]);
    setNotifications({});
  };

  // ── Complaints ────────────────────────────────────────────
  const submitComplaint = async (complaintData) => {
    try {
      const raw = await api.post("/complaints", {
        issue: complaintData.issue,
        room: complaintData.room,
        facility_id: complaintData.facility_id,
      });
      const newComplaint = normalizeComplaint(raw);
      setComplaints((prev) => [newComplaint, ...prev]);
      // Optimistic notification (server also inserts one into DB)
      const note = {
        id: Date.now(),
        message: `Your complaint about '${complaintData.issue.slice(0, 40)}...' has been received`,
        type: "success",
        time: new Date().toISOString(),
        read: false,
      };
      setNotifications((prev) => ({
        ...prev,
        [currentUser.id]: [note, ...(prev[currentUser.id] || [])],
      }));
      setLiveAlert(newComplaint);
      setTimeout(() => setLiveAlert(null), 8000);
      return newComplaint;
    } catch (err) {
      throw err;
    }
  };

  // ── Notifications ─────────────────────────────────────────
  const markNotificationRead = (studentId, notifId) => {
    setNotifications((prev) => ({
      ...prev,
      [studentId]: (prev[studentId] || []).map((n) =>
        n.id === notifId ? { ...n, read: true } : n
      ),
    }));
    api.patch(`/notifications/${notifId}/read`).catch(() => {});
  };

  const markAllRead = (studentId) => {
    setNotifications((prev) => ({
      ...prev,
      [studentId]: (prev[studentId] || []).map((n) => ({ ...n, read: true })),
    }));
    api.patch("/notifications/read-all").catch(() => {});
  };

  return (
    <AppContext.Provider
      value={{
        currentUser,
        userRole,
        complaints,
        notifications,
        hostels,
        liveAlert,
        loginStudent,
        logout,
        submitComplaint,
        markNotificationRead,
        markAllRead,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside AppProvider");
  return ctx;
}
