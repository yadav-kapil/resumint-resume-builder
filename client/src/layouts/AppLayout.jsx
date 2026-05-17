import { useState } from "react";
import { Outlet } from "react-router";
import AppTopbar from "../components/app/AppTopbar";
import Sidebar from "../components/app/Sidebar";


const AppLayout = () => {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#fbfbff] text-slate-950">
      <Sidebar
        isCollapsed={isSidebarCollapsed}
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        onToggleCollapse={() => setIsSidebarCollapsed((value) => !value)}
      />

      <div
        className={`min-h-screen transition-all duration-300 ${
          isSidebarCollapsed ? "md:pl-20" : "md:pl-60"
        }`}
      >
        <AppTopbar
          isSidebarOpen={isSidebarOpen}
          onMenuClick={() => setIsSidebarOpen((value) => !value)}
        />

        <main className="px-4 pb-8 pt-5 sm:px-6 lg:px-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AppLayout;
