import { useState } from "react";

import Sidebar from "../components/dashboard/Sidebar";
import Topbar from "../components/dashboard/Topbar";

const DashboardLayout = ({ children }) => {

  const [sidebarOpen, setSidebarOpen] =
    useState(false);

  return (

    <div className="min-h-screen bg-[#F5F7FB] dark:bg-[#1F2437]">

      <Sidebar
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
      />

      <main className="lg:pl-64">

        <Topbar
          setSidebarOpen={setSidebarOpen}
        />

        {children}

      </main>

    </div>

  );

};

export default DashboardLayout;