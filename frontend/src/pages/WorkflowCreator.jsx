import { useState } from "react";
import Sidebar from "../components/dashboard/Sidebar";
import Topbar from "../components/dashboard/Topbar";
import WorkflowWizard from "../components/workflow/WorkflowWizard";



const WorkflowCreator = () => {

    const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen lg:flex bg-[#f5f7fb] dark:bg-[#1f2437]">

      <Sidebar
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
        />

      <div className="flex-1 lg:pl-64">

        <Topbar setSidebarOpen={setSidebarOpen} />

        <div className="p-4 md:p-6">

          <div className="flex flex-col lg:flex-row justify-between">

            <div>
              <h1 className="text-3xl md:text-5xl font-bold dark:text-white">
                Create New Workflow
              </h1>

              <p className="text-gray-500 mt-2">
                Set up a professional signing ceremony in four easy steps.
              </p>
            </div>

            <div className="mt-4 lg:mt-0 text-gray-500">
              ID: WF-2023-0892
            </div>

          </div>

          {/* <WorkflowSteps />

          <UploadDocument /> */}

          <WorkflowWizard />

        </div>

      </div>

    </div>
  );
};

export default WorkflowCreator;