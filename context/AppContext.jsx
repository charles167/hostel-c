import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import { api, normalizeComplaint, normalizeNotification } from "../utils/api";

const AppContext = createContext(null);

// ── Student-only context ──────────────────────────────────────
// This app (client/) is for students only.
// Admin functionality lives exclusively in admin/context/AppContext.jsx

export function AppProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [userRole, setUserRole]       = useState(null); // always 'student'
  const [token, setToken]             = useState(null);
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

  // ── Restore student session from localStorage on mount ────
  useEffect(() => {
    const storedToken = localStorage.getItem("token");
    const storedUser  = localStorage.getItem("user");
    const storedRole  = localStorage.getItem("role");
    if (storedToken && storedUser && storedRole === "student") {
      try {
        const user = JSON.parse(storedUser);
        setToken(storedToken);
        setCurrentUser(user);
        setUserRole("student");
        loadStudentData(user.id);
      } catch { /* ignore corrupt data */ }
    }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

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
      loadStudentData(normalUser.id);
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
