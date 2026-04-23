import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import { api, normalizeComplaint, normalizeNotification } from "../utils/api";

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [userRole, setUserRole]       = useState(null); // 'student' | 'admin'
  const [token, setToken]             = useState(null);
  const [complaints, setComplaints]   = useState([]);
  const [notifications, setNotifications] = useState({}); // { [userId]: [...] }
  const [pendingAdmins, setPendingAdmins]   = useState([]);
  const [approvedAdmins, setApprovedAdmins] = useState([]);
  const [staff, setStaff]             = useState([]);
  const [hostels, setHostels]         = useState([]);
  const [liveAlert, setLiveAlert]     = useState(null);

  // ── Load data after login ─────────────────────────────────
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

  const loadAdminData = useCallback(async (isSuperAdmin = false) => {
    try {
      const fetches = [
        api.get("/complaints"),
        api.get("/staff"),
        api.get("/hostels"),
      ];
      if (isSuperAdmin) fetches.push(api.get("/admins/pending"));
      const [complaintsRaw, staffRaw, hostelsRaw, pending] = await Promise.all(fetches);
      setComplaints(complaintsRaw.map(normalizeComplaint));
      setStaff(staffRaw);
      setHostels(hostelsRaw);
      if (pending) setPendingAdmins(pending);
    } catch { /* non-critical */ }
  }, []);

  // ── Restore session from localStorage on mount ────────────
  useEffect(() => {
    const storedToken = localStorage.getItem("token");
    const storedUser  = localStorage.getItem("user");
    const storedRole  = localStorage.getItem("role");
    if (storedToken && storedUser && storedRole) {
      try {
        const user = JSON.parse(storedUser);
        setToken(storedToken);
        setCurrentUser(user);
        setUserRole(storedRole);
        if (storedRole === "student") loadStudentData(user.id);
        if (storedRole === "admin")   loadAdminData(user.is_super_admin ?? user.isSuperAdmin ?? false);
      } catch { /* ignore corrupt data */ }
    }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // ── Auth ──────────────────────────────────────────────────
  const loginStudent = async (matric, password) => {
    try {
      const { token: t, user } = await api.post("/auth/student/login", { matric, password });
      // Normalise hostel field from API join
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

  const loginAdmin = async (email, password) => {
    try {
      const { token: t, user } = await api.post("/auth/admin/login", { email, password });
      const normalUser = { ...user, isSuperAdmin: user.is_super_admin ?? user.isSuperAdmin };
      localStorage.setItem("token", t);
      localStorage.setItem("user",  JSON.stringify(normalUser));
      localStorage.setItem("role",  "admin");
      setToken(t);
      setCurrentUser(normalUser);
      setUserRole("admin");
      loadAdminData(normalUser.is_super_admin ?? normalUser.isSuperAdmin ?? false);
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
    setPendingAdmins([]);
    setApprovedAdmins([]);
    setStaff([]);
  };

  // ── Complaints ────────────────────────────────────────────
  const submitComplaint = async (complaintData) => {
    try {
      const raw = await api.post("/complaints", { issue: complaintData.issue });
      const newComplaint = normalizeComplaint(raw);
      setComplaints((prev) => [newComplaint, ...prev]);
      // Update notifications optimistically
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

  const updateComplaintStatus = async (id, status, assignedTo) => {
    // Optimistic update
    setComplaints((prev) =>
      prev.map((c) =>
        c.id === id
          ? { ...c, status, assignedTo: assignedTo ?? c.assignedTo, updatedAt: new Date().toISOString() }
          : c
      )
    );
    try {
      await api.patch(`/complaints/${id}`, { status, assignedTo });
    } catch {
      // revert on failure
      setComplaints((prev) =>
        prev.map((c) => (c.id === id ? { ...c, status: c.status } : c))
      );
    }
    // Notify the student (optimistic)
    const complaint = complaints.find((c) => c.id === id);
    if (complaint) {
      const note = {
        id: Date.now(),
        message: `Your complaint #${id} status updated to: ${status}`,
        type: status === "Resolved" ? "success" : "info",
        time: new Date().toISOString(),
        read: false,
      };
      setNotifications((prev) => ({
        ...prev,
        [complaint.studentId]: [note, ...(prev[complaint.studentId] || [])],
      }));
    }
  };

  // ── Admins ────────────────────────────────────────────────
  const approveAdmin = async (id) => {
    setPendingAdmins((prev) => prev.filter((a) => a.id !== id));
    try {
      await api.patch(`/admins/${id}/approve`);
    } catch { /* revert handled by reload */ }
  };

  const rejectAdmin = async (id) => {
    setPendingAdmins((prev) => prev.filter((a) => a.id !== id));
    try {
      await api.patch(`/admins/${id}/reject`);
    } catch { /* revert handled by reload */ }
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
        pendingAdmins,
        approvedAdmins,
        staff,
        hostels,
        liveAlert,
        loginStudent,
        loginAdmin,
        logout,
        submitComplaint,
        updateComplaintStatus,
        approveAdmin,
        rejectAdmin,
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
