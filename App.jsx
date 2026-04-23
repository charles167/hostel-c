import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AppProvider, useApp } from "./context/AppContext";
import Layout from "./components/Layout";

import LandingPage from "./LandingPage";
import StudentLogin from "./students/StudentLogin";
import StudentRegister from "./students/StudentRegister";

import StudentDashboard from "./students/StudentDashboard";
import MakeComplaint from "./students/MakeComplaint";
import MyComplaints from "./students/MyComplaints";
import StudentNotifications from "./students/StudentNotifications";

function StudentRoute({ children }) {
  const { currentUser, userRole } = useApp();
  if (!currentUser || userRole !== "student") return <Navigate to="/login/student" replace />;
  return <Layout>{children}</Layout>;
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />

      <Route path="/login/student"        element={<StudentLogin />} />
      <Route path="/register/student"     element={<StudentRegister />} />

      <Route path="/student"              element={<StudentRoute><StudentDashboard /></StudentRoute>} />
      <Route path="/student/complaint"    element={<StudentRoute><MakeComplaint /></StudentRoute>} />
      <Route path="/student/my-complaints" element={<StudentRoute><MyComplaints /></StudentRoute>} />
      <Route path="/student/notifications" element={<StudentRoute><StudentNotifications /></StudentRoute>} />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppProvider>
        <AppRoutes />
      </AppProvider>
    </BrowserRouter>
  );
}