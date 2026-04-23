import React from "react";
import Sidebar from "./Sidebar";
import LiveAlertBanner from "./LiveAlertBanner";

export default function Layout({ children }) {
  return (
    <div className="flex h-screen overflow-hidden bg-[#0a0f1e]">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <LiveAlertBanner />
        <main className="flex-1 overflow-y-auto p-5 md:p-7">
          {children}
        </main>
      </div>
    </div>
  );
}
