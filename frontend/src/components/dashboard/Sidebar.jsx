
// import {
//   LayoutDashboard,
//   FileText,
//   Users,
//   Clock3,
//   Settings,
//   GitBranch,
//   LogOut,
//   X,
//   ShieldCheck ,
// } from "lucide-react";

// import { logoutUser } from "../../api/authApi";
// import { NavLink } from "react-router-dom";
// import { useAuth } from "../../context/AuthContext";

// const Sidebar = ({
//   sidebarOpen,
//   setSidebarOpen,
// }) => {

//   const menus = [
//     {
//       name: "Dashboard",
//       path: "/dashboard",
//       icon: LayoutDashboard,
//     },
//     {
//       name: "Workflows",
//       path: "/workflows",
//       icon: GitBranch,
//     },
//     {
//       name: "Documents",
//       path: "/documents",
//       icon: FileText,
//     },
//     {
//       name: "Users",
//       path: "/users",
//       icon: Users,
//     },
//     {
//       name: "Roles",
//       icon: ShieldCheck,
//       path: "/roles",
//     },
//     {
//       name: "Signatories",
//       path: "/signatories",
//       icon: Users,
//     },
//     {
//       name: "Tracking",
//       path: "/tracking",
//       icon: Clock3,
//     },
//     {
//       name: "Audit Logs",
//       path: "/audit-logs",
//       icon: Clock3,
//     },
//     {
//       name: "Settings",
//       path: "/settings",
//       icon: Settings,
//     },
//   ];

//   const { user, loading } = useAuth();

//   const handleLogout = async () => {
//     try {
//       await logoutUser();

//       localStorage.clear();

//       window.location.href = "/";
//     } catch (error) {
//       console.log(error);

//       localStorage.clear();

//       window.location.href = "/";
//     }
//   };

//   return (
//     <>
//       {/* Mobile Overlay */}

//       {sidebarOpen && (
//         <div
//           className="
//             fixed
//             inset-0
//             bg-black/50
//             z-40
//             lg:hidden
//           "
//           onClick={() => setSidebarOpen(false)}
//         />
//       )}

//       {/* Sidebar */}

//       <aside
//         className={`
//           fixed
//           top-0
//           left-0
//           z-50
//           h-screen
//           w-64
//           bg-white
//           dark:bg-[#1A1F2E]
//           border-r
//           border-gray-200
//           dark:border-gray-700
//           flex
//           flex-col
//           transition-transform
//           duration-300

//           ${
//             sidebarOpen
//               ? "translate-x-0"
//               : "-translate-x-full"
//           }

//           lg:translate-x-0
//         `}
//       >

//         {/* Logo */}

//         <div className="p-6 h-[88px] border-b dark:border-gray-700">

//           <div className="flex items-center justify-between">

//             <div>

//               <h1 className="text-3xl font-bold text-blue-600">
//                 eSign Admin
//               </h1>

//               <p className="text-gray-500 text-sm">
//                 Enterprise Workflow
//               </p>

//             </div>

//             <button
//               onClick={() => setSidebarOpen(false)}
//               className="lg:hidden"
//             >
//               <X size={24} />
//             </button>

//           </div>

//         </div>

//         {/* Navigation */}

//         <div className="flex-1 px-4 py-5 space-y-2 overflow-y-auto">

//           {menus.map((menu) => (
//             <NavLink
//               key={menu.name}
//               to={menu.path}
//               onClick={() => setSidebarOpen(false)}
//               className={({ isActive }) =>
//                 `
//                 flex
//                 items-center
//                 gap-3
//                 px-4
//                 py-3
//                 rounded-xl
//                 transition-all

//                 ${
//                   isActive
//                     ? "bg-blue-600 text-white"
//                     : "text-gray-700 dark:text-gray-300 hover:bg-blue-50 dark:hover:bg-[#2A3145]"
//                 }
//                 `
//               }
//             >
//               <menu.icon size={18} />

//               <span>{menu.name}</span>

//             </NavLink>
//           ))}

//         </div>

//         {/* User Section */}

//         <div className="p-4">

//           <div
//             className="
//               bg-gray-100
//               dark:bg-[#252B3B]
//               rounded-xl
//               overflow-hidden
//             "
//           >

//             {/* User Info */}

//             <div className="flex items-center gap-3 p-4">

//               <div
//                 className="
//                   w-12
//                   h-12
//                   rounded-xl
//                   bg-blue-100
//                   dark:bg-blue-900/30
//                   flex
//                   items-center
//                   justify-center
//                 "
//               >
//                 <span
//                   className="
//                     text-blue-600
//                     font-bold
//                     text-lg
//                   "
//                 >
//                   {user?.first_name?.charAt(0).toUpperCase()}
//                 </span>

//               </div>

//               <div>

//                 <h3 className="font-semibold dark:text-white">
//                   {loading ? "Loading..." : user?.full_name}
//                 </h3>

//                 <p className="text-sm text-gray-500 break-all">
//                   {user?.email}
//                 </p>

//                 <div className="flex items-center gap-2 mt-1">

//                   <div className="w-2 h-2 rounded-full bg-green-500"></div>

//                   <span className="text-xs text-green-600">
//                     {user?.status}
//                   </span>

//                 </div>

//               </div>

//             </div>

//             {/* Logout */}

//             <button
//               onClick={handleLogout}
//               className="
//                 w-full
//                 flex
//                 items-center
//                 gap-3
//                 px-4
//                 py-3
//                 border-t
//                 dark:border-gray-700
//                 text-red-600
//                 hover:bg-red-50
//                 dark:hover:bg-red-900/20
//                 transition
//               "
//             >
//               <LogOut size={18} />

//               <span className="font-medium cursor-pointer">
//                 Sign Out
//               </span>

//             </button>

//           </div>

//         </div>

//       </aside>
//     </>
//   );
// };

// export default Sidebar;


import {
  LayoutDashboard,
  FileText,
  Users,
  Clock3,
  Settings,
  GitBranch,
  LogOut,
  X,
  ShieldCheck,
  Building2,
} from "lucide-react";

import { logoutUser } from "../../api/authApi";
import { NavLink } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const Sidebar = ({
  sidebarOpen,
  setSidebarOpen,
}) => {

  const menus = [
    {
      name: "Dashboard",
      path: "/dashboard",
      icon: LayoutDashboard,
    },

    {
      name: "Workflows",
      path: "/workflows",
      icon: GitBranch,
    },

    {
      name: "Documents",
      path: "/documents",
      icon: FileText,
    },

    {
      name: "Users",
      path: "/users",
      icon: Users,
    },

    {
      name: "Organizations",
      path: "/organizations",
      icon: Building2,
    },

    {
      name: "Roles",
      path: "/roles",
      icon: ShieldCheck,
    },

    {
      name: "Signatories",
      path: "/signatories",
      icon: Users,
    },

    // {
    //   name: "Tracking",
    //   path: "/tracking",
    //   icon: Clock3,
    // },

    {
      name: "Audit Logs",
      path: "/audit-logs",
      icon: Clock3,
    },

    {
      name: "Settings",
      path: "/settings",
      icon: Settings,
    },
  ];


  const { user, loading } = useAuth();


  const handleLogout = async () => {

    try {

      await logoutUser();

      localStorage.clear();

      window.location.href = "/";

    } catch (error) {

      console.log(error);

      localStorage.clear();

      window.location.href = "/";

    }

  };


  return (
    <>

      {/* ==============================
          MOBILE OVERLAY
      =============================== */}

      {sidebarOpen && (
        <div
          className="
            fixed
            inset-0
            bg-black/50
            z-40
            lg:hidden
          "
          onClick={() =>
            setSidebarOpen(false)
          }
        />
      )}


      {/* ==============================
          SIDEBAR
      =============================== */}

      <aside
        className={`
          fixed
          top-0
          left-0
          z-50
          h-screen
          w-64
          bg-white
          dark:bg-[#1A1F2E]
          border-r
          border-gray-200
          dark:border-gray-700
          flex
          flex-col
          transition-transform
          duration-300

          ${
            sidebarOpen
              ? "translate-x-0"
              : "-translate-x-full"
          }

          lg:translate-x-0
        `}
      >

        {/* ==============================
            LOGO
        =============================== */}

        <div className="
          p-6
          h-[88px]
          border-b
          dark:border-gray-700
        ">

          <div className="
            flex
            items-center
            justify-between
          ">

            <div>

              <h1 className="
                text-3xl
                font-bold
                text-blue-600
              ">
                eSign Admin
              </h1>

              <p className="
                text-gray-500
                text-sm
              ">
                Enterprise Workflow
              </p>

            </div>


            <button
              onClick={() =>
                setSidebarOpen(false)
              }
              className="lg:hidden"
            >

              <X size={24} />

            </button>

          </div>

        </div>


        {/* ==============================
            NAVIGATION
        =============================== */}

        <div className="
          flex-1
          px-4
          py-5
          space-y-2
          overflow-y-auto
        ">

          {menus.map((menu) => {

            const Icon = menu.icon;

            return (
              <NavLink
                key={menu.name}
                to={menu.path}
                onClick={() =>
                  setSidebarOpen(false)
                }
                className={({ isActive }) =>
                  `
                    flex
                    items-center
                    gap-3
                    px-4
                    py-3
                    rounded-xl
                    transition-all

                    ${
                      isActive
                        ? "bg-blue-600 text-white"
                        : "text-gray-700 dark:text-gray-300 hover:bg-blue-50 dark:hover:bg-[#2A3145]"
                    }
                  `
                }
              >

                <Icon size={18} />

                <span>
                  {menu.name}
                </span>

              </NavLink>
            );

          })}

        </div>


        {/* ==============================
            USER SECTION
        =============================== */}

        <div className="p-4">

          <div className="
            bg-gray-100
            dark:bg-[#252B3B]
            rounded-xl
            overflow-hidden
          ">

            {/* User Info */}

            <div className="
              flex
              items-center
              gap-3
              p-4
            ">

              <div className="
                w-12
                h-12
                rounded-xl
                bg-blue-100
                dark:bg-blue-900/30
                flex
                items-center
                justify-center
              ">

                <span className="
                  text-blue-600
                  font-bold
                  text-lg
                ">

                  {user?.first_name
                    ?.charAt(0)
                    .toUpperCase()}

                </span>

              </div>


              <div>

                <h3 className="
                  font-semibold
                  dark:text-white
                ">

                  {loading
                    ? "Loading..."
                    : user?.full_name}

                </h3>


                <p className="
                  text-sm
                  text-gray-500
                  break-all
                ">

                  {user?.email}

                </p>


                <div className="
                  flex
                  items-center
                  gap-2
                  mt-1
                ">

                  <div className="
                    w-2
                    h-2
                    rounded-full
                    bg-green-500
                  " />

                  <span className="
                    text-xs
                    text-green-600
                  ">

                    {user?.status}

                  </span>

                </div>

              </div>

            </div>


            {/* Logout */}

            <button
              onClick={handleLogout}
              className="
                w-full
                flex
                items-center
                gap-3
                px-4
                py-3
                border-t
                dark:border-gray-700
                text-red-600
                hover:bg-red-50
                dark:hover:bg-red-900/20
                transition
              "
            >

              <LogOut size={18} />

              <span className="
                font-medium
                cursor-pointer
              ">
                Sign Out
              </span>

            </button>

          </div>

        </div>

      </aside>

    </>
  );
};

export default Sidebar;