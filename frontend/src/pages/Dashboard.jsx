

// import { useState } from "react";

// import Sidebar from "../components/dashboard/Sidebar";
// import Topbar from "../components/dashboard/Topbar";
// import WelcomeBanner from "../components/dashboard/WelcomeBanner";
// import StatsCard from "../components/dashboard/StatsCard";
// import MonthlyOverview from "../components/dashboard/MonthlyOverview";
// import WorkflowStatus from "../components/dashboard/WorkflowStatus";
// import RecentActivities from "../components/dashboard/RecentActivities";
// import { useEffect } from "react";
// import { getProfile } from "../api/authApi";
// import { useAuth } from "../context/AuthContext";
// import { dashboardStats } from "../mock/dashboardMock";



// const Dashboard = () => {
//   const [sidebarOpen, setSidebarOpen] = useState(false);
//   const { user, loading } = useAuth();

//   console.log(user);

//   console.log(user);


//   //  useEffect(() => {
//   //   const loadProfile = async () => {
//   //     try {
//   //       const response = await getProfile();

//   //       console.clear();

//   //       console.log("========== PROFILE API ==========");
//   //       console.log(response);

//   //       console.log("----------- SUCCESS ------------");
//   //       console.log(response.success);

//   //       console.log("----------- MESSAGE ------------");
//   //       console.log(response.message);

//   //       console.log("------------- DATA ------------");
//   //       console.log(response.data);

//   //       console.log("----------- USER TABLE ---------");
//   //       console.table(response.data);

//   //       console.log("================================");
//   //     } catch (error) {
//   //       console.clear();

//   //       console.log("========== PROFILE ERROR ==========");
//   //       console.log(error);

//   //       console.log("Response");
//   //       console.log(error.response);

//   //       console.log("Data");
//   //       console.log(error.response?.data);

//   //       console.log("Status");
//   //       console.log(error.response?.status);

//   //       console.log("==================================");
//   //     }
//   //   };

//   //   loadProfile();
//   // }, []);

  

//   return (
//     <div className="min-h-screen bg-[#f5f7fb] dark:bg-[#1f2437] text-black dark:text-white">

//       <Sidebar
//         sidebarOpen={sidebarOpen}
//         setSidebarOpen={setSidebarOpen}
//       />

//       <main className="w-full lg:pl-64">

//         <Topbar setSidebarOpen={setSidebarOpen} />

//         <div className="p-4 md:p-6">

//           <WelcomeBanner />

//           {/* <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5 mt-6">

//             <StatsCard title="Total Documents" value="1,250" change="+4%" />
//             <StatsCard title="Active Workflows" value="245" change="+8%" />
//             <StatsCard title="Pending Signatures" value="112" change="0%" />
//             <StatsCard title="Completed" value="890" change="+14%" />
//             <StatsCard title="Expired" value="18" change="-2%" />
//             <StatsCard title="Success Rate" value="98.5%" change="Stable" />

//           </div> */}

//           <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5 mt-6">

//             {dashboardStats.map((item) => (
//               <StatsCard
//                 key={item.id}
//                 title={item.title}
//                 value={item.value}
//                 change={item.change}
//                 trend={item.trend}
//               />
//             ))}

//           </div>

//           <div className="grid grid-cols-1 xl:grid-cols-3 gap-5 mt-6">

//             <div className="xl:col-span-2">
//               <MonthlyOverview />
//             </div>

//             <WorkflowStatus />

//           </div>

//           <RecentActivities />

//         </div>

//       </main>

//     </div>
//   );
// };

// export default Dashboard;


import { useEffect, useState } from "react";

import Sidebar from "../components/dashboard/Sidebar";
import Topbar from "../components/dashboard/Topbar";
import WelcomeBanner from "../components/dashboard/WelcomeBanner";
import StatsCard from "../components/dashboard/StatsCard";
import WorkflowStatus from "../components/dashboard/WorkflowStatus";

import {
  getDashboardMetrics,
  getWorkflowMetrics,
} from "../api/dashboardApi";

import { toast } from "react-toastify";


const Dashboard = () => {

  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [metrics, setMetrics] = useState(null);

  const [workflowMetrics, setWorkflowMetrics] = useState(null);

  const [loading, setLoading] = useState(true);


  /*
  =====================================
  LOAD DASHBOARD DATA
  =====================================
  */

  useEffect(() => {

    loadDashboard();

  }, []);


  const loadDashboard = async () => {

    try {

      setLoading(true);


      /*
      =====================================
      CALL BOTH DASHBOARD APIs
      =====================================
      */

      const results = await Promise.allSettled([
        getDashboardMetrics(),
        getWorkflowMetrics(),
      ]);


      /*
      =====================================
      DASHBOARD METRICS
      =====================================
      */

      if (results[0].status === "fulfilled") {

        console.log(
          "===== DASHBOARD METRICS ====="
        );

        console.log(
          results[0].value
        );


        setMetrics(
          results[0].value?.data || {}
        );

      } else {

        console.error(
          "Dashboard metrics failed:",
          results[0].reason
        );

      }


      /*
      =====================================
      WORKFLOW METRICS
      =====================================
      */

      if (results[1].status === "fulfilled") {

        console.log(
          "===== WORKFLOW METRICS ====="
        );

        console.log(
          results[1].value
        );


        setWorkflowMetrics(
          results[1].value?.data || {}
        );

      } else {

        console.error(
          "Workflow metrics failed:",
          results[1].reason
        );

      }


      /*
      =====================================
      BOTH APIs FAILED
      =====================================
      */

      if (
        results[0].status === "rejected" &&
        results[1].status === "rejected"
      ) {

        toast.error(
          "Unable to load dashboard data"
        );

      }

    } catch (error) {

      console.error(
        "Dashboard loading error:",
        error
      );

      toast.error(
        "Failed to load dashboard"
      );

    } finally {

      setLoading(false);

    }

  };


  /*
  =====================================
  DASHBOARD STATISTICS
  =====================================
  */

  const dashboardStats = [

    {
      id: 1,

      title: "Total Documents",

      value:
        metrics?.total_documents ?? 0,
    },


    {
      id: 2,

      title: "Active Workflows",

      value:
        metrics?.active_workflows ?? 0,
    },


    {
      id: 3,

      title: "Pending Signatures",

      value:
        metrics?.pending_signatures ?? 0,
    },


    {
      id: 4,

      title: "Completed Workflows",

      value:
        metrics?.completed_workflows ?? 0,
    },


    {
      id: 5,

      title: "Total Workflows",

      value:
        metrics?.total_workflows ?? 0,
    },


    {
      id: 6,

      title: "Completion Rate",

      value:
        `${metrics?.completion_rate ?? 0}%`,
    },

  ];


  /*
  =====================================
  LOADING STATE
  =====================================
  */

  if (loading) {

    return (

      <div className="
        min-h-screen
        bg-[#f5f7fb]
        dark:bg-[#1f2437]
        flex
        items-center
        justify-center
        text-gray-600
        dark:text-gray-300
      ">

        <div className="text-center">

          <div className="
            w-10
            h-10
            border-4
            border-blue-600
            border-t-transparent
            rounded-full
            animate-spin
            mx-auto
            mb-4
          " />

          <p>
            Loading dashboard...
          </p>

        </div>

      </div>

    );

  }


  /*
  =====================================
  MAIN DASHBOARD
  =====================================
  */

  return (

    <div className="
      min-h-screen
      bg-[#f5f7fb]
      dark:bg-[#1f2437]
      text-black
      dark:text-white
    ">


      {/* =================================
          SIDEBAR
      ================================= */}

      <Sidebar
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
      />


      <main className="w-full lg:pl-64">


        {/* =================================
            TOPBAR
        ================================= */}

        <Topbar
          setSidebarOpen={setSidebarOpen}
        />


        <div className="p-4 md:p-6">


          {/* =================================
              WELCOME BANNER
          ================================= */}

          <WelcomeBanner />


          {/* =================================
              DASHBOARD STATISTICS
          ================================= */}

          <div className="
            grid
            grid-cols-1
            sm:grid-cols-2
            xl:grid-cols-3
            gap-5
            mt-6
          ">

            {dashboardStats.map((item) => (

              <StatsCard
                key={item.id}
                title={item.title}
                value={item.value}
              />

            ))}

          </div>


          {/* =================================
              WORKFLOW SECTION
          ================================= */}

          <div className="
            grid
            grid-cols-1
            xl:grid-cols-2
            gap-5
            mt-6
          ">


            {/* =================================
                WORKFLOW STATUS
            ================================= */}

            <WorkflowStatus
              workflowMetrics={
                workflowMetrics
              }
            />


            {/* =================================
                WORKFLOW SUMMARY
            ================================= */}

            <div className="
              bg-white
              dark:bg-[#252B3B]
              rounded-2xl
              shadow-sm
              p-6
            ">

              <h2 className="
                text-xl
                font-semibold
                text-gray-900
                dark:text-white
                mb-6
              ">
                Workflow Summary
              </h2>


              {/* Sequential Workflows */}

              <div className="
                flex
                justify-between
                items-center
                p-4
                rounded-xl
                bg-gray-50
                dark:bg-[#1A1F2E]
                mb-4
              ">

                <div>

                  <p className="
                    text-sm
                    text-gray-500
                    dark:text-gray-400
                  ">
                    Workflow Type
                  </p>

                  <p className="
                    font-semibold
                    text-gray-900
                    dark:text-white
                    mt-1
                  ">
                    Sequential
                  </p>

                </div>


                <span className="
                  text-xl
                  font-bold
                  text-blue-600
                ">
                  {
                    workflowMetrics
                      ?.by_type
                      ?.SEQUENTIAL ?? 0
                  }
                </span>

              </div>


              {/* Average Completion */}

              <div className="
                flex
                justify-between
                items-center
                p-4
                rounded-xl
                bg-gray-50
                dark:bg-[#1A1F2E]
              ">

                <div>

                  <p className="
                    text-sm
                    text-gray-500
                    dark:text-gray-400
                  ">
                    Average Completion
                  </p>

                  <p className="
                    font-semibold
                    text-gray-900
                    dark:text-white
                    mt-1
                  ">
                    Completion Time
                  </p>

                </div>


                <span className="
                  text-xl
                  font-bold
                  text-blue-600
                ">
                  {
                    workflowMetrics
                      ?.avg_completion_days ?? 0
                  }{" "}
                  days
                </span>

              </div>


              {/* Total Workflows */}

              <div className="
                flex
                justify-between
                items-center
                p-4
                rounded-xl
                bg-gray-50
                dark:bg-[#1A1F2E]
                mt-4
              ">

                <div>

                  <p className="
                    text-sm
                    text-gray-500
                    dark:text-gray-400
                  ">
                    Total Workflows
                  </p>

                  <p className="
                    font-semibold
                    text-gray-900
                    dark:text-white
                    mt-1
                  ">
                    All Workflow Statuses
                  </p>

                </div>


                <span className="
                  text-xl
                  font-bold
                  text-blue-600
                ">
                  {
                    metrics?.total_workflows ?? 0
                  }
                </span>

              </div>

            </div>

          </div>

        </div>

      </main>

    </div>

  );

};


export default Dashboard;