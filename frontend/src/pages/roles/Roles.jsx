
// import { useEffect, useMemo, useState } from "react";
// import { useNavigate } from "react-router-dom";

// import {
//   Plus,
//   ArrowLeft,
//   Search,
//   RefreshCw,
// } from "lucide-react";

// import DashboardLayout from "../../layout/DashboardLayout";

// import {
//   getRoles,
//   getRoleById,
//   deleteRole,
// } from "../../api/roleApi";

// import RoleTable from "../../components/roles/RoleTable";
// import DeleteRoleModal from "../../components/roles/DeleteRoleModal";

// import { toast } from "react-toastify";


// const Roles = () => {

//   const navigate = useNavigate();


//   // ========================================
//   // STATE
//   // ========================================

//   const [roles, setRoles] = useState([]);

//   const [loading, setLoading] =
//     useState(true);

//   const [search, setSearch] =
//     useState("");

//   const [selectedRole, setSelectedRole] =
//     useState(null);

//   const [showDelete, setShowDelete] =
//     useState(false);

//   const [page, setPage] =
//     useState(1);

//   const rowsPerPage = 10;


//   // ========================================
//   // LOAD ROLES
//   // ========================================

//   const loadRoles = async () => {

//     try {

//       setLoading(true);


//       // ------------------------------------
//       // Get basic roles
//       // ------------------------------------

//       const response =
//         await getRoles();


//       console.log(
//         "===== ROLES LIST RESPONSE ====="
//       );

//       console.log(response);


//       const roleList =
//         response?.data || [];


//       // ------------------------------------
//       // Get complete details for each role
//       // ------------------------------------

//       const detailedRoles =
//         await Promise.all(

//           roleList.map(async (role) => {

//             try {

//               const detailResponse =
//                 await getRoleById(role.id);


//               const detail =
//                 detailResponse?.data ||
//                 detailResponse;


//               /*
//               Merge basic role data
//               with detailed role data.
//               */

//               return {
//                 ...role,
//                 ...detail,
//               };

//             } catch (error) {

//               console.error(
//                 `Failed to load role details for ${role.id}`,
//                 error
//               );


//               /*
//               If detail API fails,
//               still keep the basic role.
//               */

//               return role;

//             }

//           })

//         );


//       console.log(
//         "===== DETAILED ROLES ====="
//       );

//       console.log(
//         detailedRoles
//       );


//       setRoles(
//         detailedRoles
//       );


//     } catch (error) {

//       console.error(
//         "Failed to load roles",
//         error
//       );


//       toast.error(
//         error?.response?.data?.message ||
//         "Failed to load roles"
//       );


//     } finally {

//       setLoading(false);

//     }

//   };


//   // ========================================
//   // INITIAL LOAD
//   // ========================================

//   useEffect(() => {

//     loadRoles();

//   }, []);


//   // ========================================
//   // RESET PAGE WHEN SEARCHING
//   // ========================================

//   useEffect(() => {

//     setPage(1);

//   }, [search]);


//   // ========================================
//   // SEARCH
//   // ========================================

//   const filteredRoles = useMemo(() => {

//     const keyword =
//       search
//         .toLowerCase()
//         .trim();


//     return roles.filter((role) => {

//       /*
//       Get permission names/codes
//       from role_permissions.
//       */

//       const permissionText =
//         Array.isArray(
//           role.role_permissions
//         )
//           ? role.role_permissions
//               .map(
//                 (item) =>
//                   item.permission?.name ||
//                   item.permission?.code ||
//                   ""
//               )
//               .join(" ")
//               .toLowerCase()
//           : "";


//       return (

//         role.name
//           ?.toLowerCase()
//           .includes(keyword) ||

//         role.description
//           ?.toLowerCase()
//           .includes(keyword) ||

//         permissionText.includes(keyword)

//       );

//     });

//   }, [roles, search]);


//   // ========================================
//   // PAGINATION
//   // ========================================

//   const totalPages = Math.ceil(
//     filteredRoles.length /
//       rowsPerPage
//   );


//   const paginatedRoles =
//     filteredRoles.slice(
//       (page - 1) * rowsPerPage,
//       page * rowsPerPage
//     );


//   // ========================================
//   // DELETE ROLE
//   // ========================================

//   const handleDelete = async () => {

//     if (!selectedRole) return;


//     try {

//       await deleteRole(
//         selectedRole.id
//       );


//       toast.success(
//         "Role deleted successfully"
//       );


//       setShowDelete(false);

//       setSelectedRole(null);


//       await loadRoles();


//     } catch (error) {

//       console.error(
//         "DELETE ROLE ERROR:",
//         error
//       );


//       toast.error(
//         error?.response?.data?.message ||
//         "Failed to delete role"
//       );

//     }

//   };


//   // ========================================
//   // RENDER
//   // ========================================

//   return (

//     <DashboardLayout>

//       <div className="
//         px-4
//         sm:px-6
//         lg:px-8
//         py-6
//       ">


//         {/* ==================================
//             HEADER
//         =================================== */}

//         <div className="
//           flex
//           flex-col
//           gap-5
//           lg:flex-row
//           lg:items-center
//           lg:justify-between
//         ">


//           <div>


//             {/* ===============================
//                 BACK BUTTON
//             ================================ */}

//             <button
//               onClick={() => navigate(-1)}
//               className="
//                 mb-4
//                 flex
//                 items-center
//                 gap-2
//                 text-blue-600
//                 dark:text-blue-400
//                 hover:text-blue-700
//               "
//             >

//               <ArrowLeft size={18} />

//               Back

//             </button>


//             {/* ===============================
//                 BREADCRUMB
//             ================================ */}

//             <p className="
//               text-sm
//               text-gray-500
//               dark:text-gray-400
//             ">

//               Dashboard /

//               <span className="
//                 text-blue-600
//               ">

//                 {" "}
//                 Roles

//               </span>

//             </p>


//             {/* ===============================
//                 TITLE
//             ================================ */}

//             <h1 className="
//               mt-2
//               text-3xl
//               font-bold
//               text-gray-900
//               dark:text-white
//             ">

//               Roles

//             </h1>


//             <p className="
//               mt-2
//               text-gray-600
//               dark:text-gray-400
//             ">

//               Manage all system roles and permissions.

//             </p>

//           </div>


//           {/* ===============================
//               CREATE ROLE
//           ================================ */}

//           <button
//             onClick={() =>
//               navigate("/roles/create")
//             }
//             className="
//               flex
//               items-center
//               justify-center
//               gap-2
//               rounded-xl
//               bg-blue-600
//               px-5
//               py-3
//               font-semibold
//               text-white
//               transition
//               hover:bg-blue-700
//             "
//           >

//             <Plus size={18} />

//             Create Role

//           </button>


//         </div>


//         {/* ==================================
//             SEARCH
//         =================================== */}

//         <div className="
//           mt-8
//           rounded-xl
//           border
//           border-gray-200
//           dark:border-gray-700
//           bg-white
//           dark:bg-[#1A1F2E]
//           p-5
//           shadow-sm
//         ">

//           <div className="
//             flex
//             flex-col
//             md:flex-row
//             gap-4
//           ">


//             {/* SEARCH INPUT */}

//             <div className="
//               relative
//               flex-1
//             ">

//               <Search
//                 size={18}
//                 className="
//                   absolute
//                   left-4
//                   top-1/2
//                   -translate-y-1/2
//                   text-gray-400
//                 "
//               />


//               <input
//                 type="text"
//                 placeholder="Search roles..."
//                 value={search}
//                 onChange={(e) =>
//                   setSearch(
//                     e.target.value
//                   )
//                 }
//                 className="
//                   w-full
//                   rounded-xl
//                   border
//                   border-gray-300
//                   dark:border-gray-700
//                   bg-white
//                   dark:bg-[#252B3B]
//                   text-gray-900
//                   dark:text-white
//                   placeholder:text-gray-400
//                   pl-11
//                   pr-4
//                   py-3
//                   outline-none
//                   focus:ring-2
//                   focus:ring-blue-500
//                 "
//               />

//             </div>


//             {/* REFRESH */}

//             <button
//               onClick={loadRoles}
//               disabled={loading}
//               className="
//                 flex
//                 items-center
//                 justify-center
//                 gap-2
//                 rounded-xl
//                 border
//                 border-gray-300
//                 dark:border-gray-700
//                 px-5
//                 py-3
//                 hover:bg-gray-100
//                 dark:hover:bg-[#252B3B]
//                 transition
//                 disabled:opacity-50
//                 disabled:cursor-not-allowed
//               "
//             >

//               <RefreshCw
//                 size={18}
//                 className={
//                   loading
//                     ? "animate-spin"
//                     : ""
//                 }
//               />

//               Refresh

//             </button>


//           </div>

//         </div>


//         {/* ==================================
//             TABLE
//         =================================== */}

//         <div className="
//           mt-6
//           rounded-xl
//           border
//           border-gray-200
//           dark:border-gray-700
//           bg-white
//           dark:bg-[#1A1F2E]
//           shadow-sm
//           overflow-hidden
//         ">


//           {/* ===============================
//               LOADING
//           ================================ */}

//           {loading ? (

//             <div className="
//               p-16
//               text-center
//             ">

//               <div className="
//                 inline-block
//                 h-10
//                 w-10
//                 animate-spin
//                 rounded-full
//                 border-4
//                 border-blue-600
//                 border-t-transparent
//               " />


//               <p className="
//                 mt-4
//                 text-gray-500
//                 dark:text-gray-400
//               ">

//                 Loading Roles...

//               </p>

//             </div>


//           ) : filteredRoles.length === 0 ? (


//             /* =============================
//                EMPTY
//             ============================== */

//             <div className="
//               py-20
//               text-center
//             ">

//               <h2 className="
//                 text-xl
//                 font-semibold
//                 text-gray-700
//                 dark:text-white
//               ">

//                 No Roles Found

//               </h2>


//               <p className="
//                 mt-2
//                 text-gray-500
//                 dark:text-gray-400
//               ">

//                 Try another search keyword.

//               </p>

//             </div>


//           ) : (


//             /* =============================
//                ROLE TABLE
//             ============================== */

//             <RoleTable
//               roles={paginatedRoles}

//               onView={(id) =>
//                 navigate(
//                   `/roles/${id}`
//                 )
//               }

//               onEdit={(id) =>
//                 navigate(
//                   `/roles/${id}/edit`
//                 )
//               }

//               onDelete={(role) => {

//                 setSelectedRole(
//                   role
//                 );

//                 setShowDelete(
//                   true
//                 );

//               }}

//             />

//           )}

//         </div>


//         {/* ==================================
//             PAGINATION
//         =================================== */}

//         {!loading &&
//           totalPages > 1 && (

//             <div className="
//               mt-6
//               flex
//               flex-col
//               sm:flex-row
//               items-center
//               justify-between
//               gap-4
//             ">


//               <p className="
//                 text-sm
//                 text-gray-600
//                 dark:text-gray-400
//               ">

//                 Showing

//                 <span className="
//                   font-semibold
//                 ">

//                   {" "}
//                   {(page - 1) *
//                     rowsPerPage +
//                     1}

//                 </span>

//                 -

//                 <span className="
//                   font-semibold
//                 ">

//                   {" "}
//                   {Math.min(
//                     page *
//                       rowsPerPage,
//                     filteredRoles.length
//                   )}

//                 </span>

//                 {" "}of

//                 <span className="
//                   font-semibold
//                 ">

//                   {" "}
//                   {filteredRoles.length}

//                 </span>

//                 {" "}roles

//               </p>


//               <div className="
//                 flex
//                 items-center
//                 gap-2
//               ">


//                 {/* PREVIOUS */}

//                 <button
//                   disabled={page === 1}
//                   onClick={() =>
//                     setPage(
//                       (prev) =>
//                         prev - 1
//                     )
//                   }
//                   className="
//                     rounded-lg
//                     border
//                     border-gray-300
//                     dark:border-gray-700
//                     px-4
//                     py-2
//                     disabled:opacity-50
//                     disabled:cursor-not-allowed
//                     hover:bg-gray-100
//                     dark:hover:bg-[#252B3B]
//                     transition
//                   "
//                 >

//                   Previous

//                 </button>


//                 {/* PAGE NUMBERS */}

//                 {Array.from(
//                   {
//                     length:
//                       totalPages,
//                   },
//                   (_, index) =>
//                     index + 1
//                 ).map(
//                   (pageNumber) => (

//                     <button
//                       key={
//                         pageNumber
//                       }
//                       onClick={() =>
//                         setPage(
//                           pageNumber
//                         )
//                       }
//                       className={`
//                         h-10
//                         w-10
//                         rounded-lg
//                         font-medium
//                         transition

//                         ${
//                           page ===
//                           pageNumber

//                             ? "bg-blue-600 text-white"

//                             : "border border-gray-300 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-[#252B3B]"
//                         }
//                       `}
//                     >

//                       {pageNumber}

//                     </button>

//                   )
//                 )}


//                 {/* NEXT */}

//                 <button
//                   disabled={
//                     page ===
//                     totalPages
//                   }
//                   onClick={() =>
//                     setPage(
//                       (prev) =>
//                         prev + 1
//                     )
//                   }
//                   className="
//                     rounded-lg
//                     border
//                     border-gray-300
//                     dark:border-gray-700
//                     px-4
//                     py-2
//                     disabled:opacity-50
//                     disabled:cursor-not-allowed
//                     hover:bg-gray-100
//                     dark:hover:bg-[#252B3B]
//                     transition
//                   "
//                 >

//                   Next

//                 </button>


//               </div>

//             </div>

//           )}


//         {/* ==================================
//             DELETE MODAL
//         =================================== */}

//         <DeleteRoleModal

//           open={showDelete}

//           role={selectedRole}

//           onClose={() => {

//             setShowDelete(
//               false
//             );

//             setSelectedRole(
//               null
//             );

//           }}

//           onConfirm={
//             handleDelete
//           }

//         />


//       </div>

//     </DashboardLayout>

//   );

// };


// export default Roles;


import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Plus,
  Search,
  RefreshCw,
  Eye,
  Pencil,
  Trash2,
  ShieldCheck,
  ArrowLeft,
} from "lucide-react";
import { toast } from "react-toastify";

import DashboardLayout from "../../layout/DashboardLayout";
import {
  getRoles,
  deleteRole,
} from "../../api/roleApi";

const Roles = () => {
  const navigate = useNavigate();

  const [roles, setRoles] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadRoles();
  }, []);

  const loadRoles = async () => {
    try {
      setLoading(true);

      const response = await getRoles();

      console.log("===== ROLES LIST RESPONSE =====");
      console.log(response);

      setRoles(response?.data || []);
    } catch (error) {
      console.error("Failed to load roles", error);

      toast.error(
        error?.response?.data?.message ||
          "Failed to load roles"
      );
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (roleId) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this role?"
    );

    if (!confirmed) return;

    try {
      await deleteRole(roleId);

      toast.success("Role deleted successfully");

      loadRoles();
    } catch (error) {
      console.error("Failed to delete role", error);

      toast.error(
        error?.response?.data?.message ||
          "Failed to delete role"
      );
    }
  };

  const filteredRoles = roles.filter((role) =>
    role.name
      ?.toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <DashboardLayout>

      <div className="p-6">

        {/* Back Button */}

        {/* <button
          onClick={() => navigate(-1)}
          className="
            flex
            items-center
            gap-2
            text-blue-600
            hover:text-blue-800
            mb-6
          "
        >
          <ArrowLeft size={20} />

          <span className="text-lg">
            Back
          </span>
        </button> */}

        {/* Back Button */}

            <button
              type="button"
              onClick={() => navigate("/roles")}
              className="
                h-10
                w-10
                rounded-lg
                border
                border-gray-300
                dark:border-gray-700
                bg-white
                dark:bg-[#252B3B]
                hover:bg-gray-100
                dark:hover:bg-[#31394D]
                transition
                flex
                items-center
                justify-center
              "
            >

              <ArrowLeft size={20} />

            </button>


        {/* Header */}

        <div className="
          flex
          flex-col
          sm:flex-row
          sm:items-center
          sm:justify-between
          gap-4
          mb-8
        ">

          <div>

            <h1 className="
              text-3xl
              font-bold
              text-gray-900
              dark:text-white
            ">
              Roles
            </h1>

            <p className="
              mt-2
              text-gray-500
              dark:text-gray-400
            ">
              Manage all system roles and permissions.
            </p>

          </div>


          {/* Create Role */}

          <button
            onClick={() => navigate("/roles/create")}
            className="
              flex
              items-center
              justify-center
              gap-2
              px-6
              py-3
              rounded-xl
              bg-blue-600
              hover:bg-blue-700
              text-white
              font-semibold
              transition
            "
          >

            <Plus size={20} />

            Create Role

          </button>

        </div>


        {/* Search */}

        <div className="
          bg-white
          dark:bg-[#252B3B]
          rounded-xl
          border
          border-gray-200
          dark:border-gray-700
          p-5
          mb-8
        ">

          <div className="
            flex
            flex-col
            md:flex-row
            gap-4
          ">

            <div className="relative flex-1">

              <Search
                size={20}
                className="
                  absolute
                  left-4
                  top-1/2
                  -translate-y-1/2
                  text-gray-400
                "
              />

              <input
                type="text"
                value={search}
                onChange={(e) =>
                  setSearch(e.target.value)
                }
                placeholder="Search roles..."
                className="
                  w-full
                  pl-12
                  pr-4
                  py-3
                  rounded-xl
                  border
                  border-gray-300
                  dark:border-gray-600
                  bg-white
                  dark:bg-[#1A1F2E]
                  text-gray-900
                  dark:text-white
                  outline-none
                  focus:ring-2
                  focus:ring-blue-500
                "
              />

            </div>


            <button
              onClick={loadRoles}
              className="
                flex
                items-center
                justify-center
                gap-2
                px-6
                py-3
                rounded-xl
                border
                border-gray-300
                dark:border-gray-600
                hover:bg-gray-100
                dark:hover:bg-[#31394D]
                transition
              "
            >

              <RefreshCw
                size={18}
                className={
                  loading
                    ? "animate-spin"
                    : ""
                }
              />

              Refresh

            </button>

          </div>

        </div>


        {/* Roles Table */}

        <div className="
          bg-white
          dark:bg-[#252B3B]
          rounded-xl
          shadow
          border
          border-gray-200
          dark:border-gray-700
          overflow-hidden
        ">

          <div className="overflow-x-auto">

            <table className="w-full">

              {/* TABLE HEADER */}

              <thead className="
                bg-gray-100
                dark:bg-[#1A1F2E]
              ">

                <tr>

                  <th className="
                    p-4
                    text-left
                    dark:text-white
                  ">
                    Role
                  </th>

                  <th className="
                    p-4
                    text-left
                    dark:text-white
                  ">
                    Description
                  </th>

                  <th className="
                    p-4
                    text-left
                    dark:text-white
                  ">
                    Created
                  </th>

                  <th className="
                    p-4
                    text-center
                    dark:text-white
                  ">
                    Actions
                  </th>

                </tr>

              </thead>


              {/* TABLE BODY */}

              <tbody>

                {loading ? (

                  <tr>

                    <td
                      colSpan="4"
                      className="
                        p-10
                        text-center
                        text-gray-500
                      "
                    >
                      Loading roles...
                    </td>

                  </tr>

                ) : filteredRoles.length === 0 ? (

                  <tr>

                    <td
                      colSpan="4"
                      className="
                        p-10
                        text-center
                        text-gray-500
                      "
                    >
                      No roles found.
                    </td>

                  </tr>

                ) : (

                  filteredRoles.map((role) => (

                    <tr
                      key={role.id}
                      className="
                        border-t
                        border-gray-200
                        dark:border-gray-700
                        hover:bg-gray-50
                        dark:hover:bg-[#31384B]
                        transition
                      "
                    >

                      {/* ROLE */}

                      <td className="p-4">

                        <div className="
                          flex
                          items-center
                          gap-4
                        ">

                          <div className="
                            w-12
                            h-12
                            rounded-full
                            bg-blue-100
                            dark:bg-blue-900/30
                            flex
                            items-center
                            justify-center
                          ">

                            <ShieldCheck
                              size={22}
                              className="text-blue-600"
                            />

                          </div>


                          <div>

                            <h3 className="
                              font-semibold
                              text-gray-900
                              dark:text-white
                            ">
                              {role.name}
                            </h3>

                            <p className="
                              text-sm
                              text-gray-500
                            ">
                              ID: {role.id}
                            </p>

                          </div>

                        </div>

                      </td>


                      {/* DESCRIPTION */}

                      <td className="
                        p-4
                        text-gray-600
                        dark:text-gray-300
                      ">

                        {role.description ||
                          "No description"}

                      </td>


                      {/* CREATED */}

                      <td className="
                        p-4
                        text-gray-600
                        dark:text-gray-300
                        whitespace-nowrap
                      ">

                        {role.created_at
                          ? new Date(
                              role.created_at
                            ).toLocaleDateString()
                          : "--"}

                      </td>


                      {/* ACTIONS */}

                      <td className="p-4">

                        <div className="
                          flex
                          items-center
                          justify-center
                          gap-2
                        ">

                          {/* VIEW */}

                          <button
                            onClick={() =>
                              navigate(
                                `/roles/${role.id}`
                              )
                            }
                            className="
                              p-3
                              rounded-lg
                              bg-blue-100
                              dark:bg-blue-900/30
                              text-blue-600
                              hover:bg-blue-200
                              dark:hover:bg-blue-900/50
                              transition
                            "
                            title="View Role"
                          >

                            <Eye size={18} />

                          </button>


                          {/* EDIT */}

                          <button
                            onClick={() =>
                              navigate(
                                `/roles/${role.id}/edit`
                              )
                            }
                            className="
                              p-3
                              rounded-lg
                              bg-yellow-100
                              dark:bg-yellow-900/30
                              text-yellow-700
                              hover:bg-yellow-200
                              dark:hover:bg-yellow-900/50
                              transition
                            "
                            title="Edit Role"
                          >

                            <Pencil size={18} />

                          </button>


                          {/* DELETE */}

                          <button
                            onClick={() =>
                              handleDelete(role.id)
                            }
                            className="
                              p-3
                              rounded-lg
                              bg-red-100
                              dark:bg-red-900/30
                              text-red-600
                              hover:bg-red-200
                              dark:hover:bg-red-900/50
                              transition
                            "
                            title="Delete Role"
                          >

                            <Trash2 size={18} />

                          </button>

                        </div>

                      </td>

                    </tr>

                  ))

                )}

              </tbody>

            </table>

          </div>

        </div>

      </div>

    </DashboardLayout>
  );
};

export default Roles;