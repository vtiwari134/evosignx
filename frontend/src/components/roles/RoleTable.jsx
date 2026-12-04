// import {
//   Eye,
//   Pencil,
//   Trash2,
//   Shield,
// } from "lucide-react";

// const RoleTable = ({
//   roles = [],
//   onView,
//   onEdit,
//   onDelete,
// }) => {
//   return (
//     <div className="overflow-x-auto">

//       <table className="min-w-full">

//         <thead
//           className="
//           bg-gray-100
//           dark:bg-[#252B3B]
//           border-b
//           border-gray-200
//           dark:border-gray-700
//           "
//         >
//           <tr>

//             <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700 dark:text-gray-300">
//               Role
//             </th>

//             <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700 dark:text-gray-300">
//               Description
//             </th>

//             <th className="px-6 py-4 text-center text-sm font-semibold text-gray-700 dark:text-gray-300">
//               Permissions
//             </th>

//             <th className="px-6 py-4 text-center text-sm font-semibold text-gray-700 dark:text-gray-300">
//               Created
//             </th>

//             <th className="px-6 py-4 text-center text-sm font-semibold text-gray-700 dark:text-gray-300">
//               Actions
//             </th>

//           </tr>
//         </thead>

//         <tbody>

//           {roles.map((role) => (

//             <tr
//               key={role.id}
//               className="
//               border-b
//               border-gray-200
//               dark:border-gray-700
//               hover:bg-blue-50
//               dark:hover:bg-[#252B3B]
//               transition
//               "
//             >

//               {/* Role */}

//               <td className="px-6 py-5">

//                 <div className="flex items-center gap-3">

//                   <div
//                     className="
//                     h-11
//                     w-11
//                     rounded-full
//                     bg-blue-100
//                     dark:bg-blue-900/40
//                     flex
//                     items-center
//                     justify-center
//                     "
//                   >

//                     <Shield
//                       className="text-blue-600"
//                       size={20}
//                     />

//                   </div>

//                   <div>

//                     <h3
//                       className="
//                       font-semibold
//                       text-gray-900
//                       dark:text-white
//                       "
//                     >
//                       {role.name}
//                     </h3>

//                     <p
//                       className="
//                       text-xs
//                       text-gray-500
//                       dark:text-gray-400
//                       "
//                     >
//                       ID :
//                       {" "}
//                       {role.id}
//                     </p>

//                   </div>

//                 </div>

//               </td>

//               {/* Description */}

//               <td className="px-6 py-5">

//                 <p
//                   className="
//                   text-gray-600
//                   dark:text-gray-300
//                   line-clamp-2
//                   max-w-sm
//                   "
//                 >

//                   {role.description ||
//                     "No description"}

//                 </p>

//               </td>

//               {/* Permission Count */}

//               <td className="px-6 py-5 text-center">

//                 <span
//                   className="
//                   inline-flex
//                   rounded-full
//                   bg-green-100
//                   dark:bg-green-900/40
//                   px-3
//                   py-1
//                   text-sm
//                   font-semibold
//                   text-green-700
//                   dark:text-green-300
//                   "
//                 >

//                   {role.permissions?.length || 0}

//                 </span>

//               </td>

//               {/* Created */}

//               <td
//                 className="
//                 px-6
//                 py-5
//                 text-center
//                 text-gray-600
//                 dark:text-gray-300
//                 "
//               >

//                 {role.created_at
//                   ? new Date(
//                       role.created_at
//                     ).toLocaleDateString()
//                   : "--"}

//               </td>

//               {/* Actions */}

//               <td className="px-6 py-5">

//                 <div className="flex justify-center gap-2">

//                   <button
//                     onClick={() =>
//                       onView(role.id)
//                     }
//                     className="
//                     p-2.5
//                     rounded-lg
//                     bg-blue-100
//                     dark:bg-blue-900/40
//                     text-blue-600
//                     hover:scale-105
//                     transition
//                     "
//                   >

//                     <Eye size={18} />

//                   </button>

//                   <button
//                     onClick={() =>
//                       onEdit(role.id)
//                     }
//                     className="
//                     p-2.5
//                     rounded-lg
//                     bg-yellow-100
//                     dark:bg-yellow-900/40
//                     text-yellow-700
//                     hover:scale-105
//                     transition
//                     "
//                   >

//                     <Pencil size={18} />

//                   </button>

//                   <button
//                     onClick={() =>
//                       onDelete(role)
//                     }
//                     className="
//                     p-2.5
//                     rounded-lg
//                     bg-red-100
//                     dark:bg-red-900/40
//                     text-red-600
//                     hover:scale-105
//                     transition
//                     "
//                   >

//                     <Trash2 size={18} />

//                   </button>

//                 </div>

//               </td>

//             </tr>

//           ))}

//         </tbody>

//       </table>

//     </div>
//   );
// };

// export default RoleTable;

import { Eye, Pencil, Trash2, ShieldCheck } from "lucide-react";
import { useNavigate } from "react-router-dom";

const RoleTable = ({
  roles = [],
  onDelete,
}) => {

  const navigate = useNavigate();

  return (
    <div className="
      bg-white
      dark:bg-[#252B3B]
      rounded-xl
      shadow-sm
      border
      border-gray-200
      dark:border-gray-700
      overflow-hidden
    ">

      <div className="overflow-x-auto">

        <table className="w-full">

          <thead className="
            bg-gray-50
            dark:bg-[#1A1F2E]
          ">

            <tr>

              <th className="
                p-4
                text-left
                text-sm
                font-semibold
                text-gray-700
                dark:text-gray-300
              ">
                Role
              </th>

              <th className="
                p-4
                text-left
                text-sm
                font-semibold
                text-gray-700
                dark:text-gray-300
              ">
                Description
              </th>

              <th className="
                p-4
                text-center
                text-sm
                font-semibold
                text-gray-700
                dark:text-gray-300
              ">
                Permissions
              </th>

              <th className="
                p-4
                text-center
                text-sm
                font-semibold
                text-gray-700
                dark:text-gray-300
              ">
                Created
              </th>

              <th className="
                p-4
                text-center
                text-sm
                font-semibold
                text-gray-700
                dark:text-gray-300
              ">
                Actions
              </th>

            </tr>

          </thead>


          <tbody>

            {roles.length === 0 ? (

              <tr>

                <td
                  colSpan="5"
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

              roles.map((role) => {

                /*
                =================================
                GET PERMISSION COUNT
                =================================

                If backend provides role_permissions,
                use it.

                Otherwise show 0 instead of
                incorrectly displaying null.
                */

                const permissionCount =
                  Array.isArray(
                    role.role_permissions
                  )
                    ? role.role_permissions.length
                    : 0;


                return (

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
                        gap-3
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

                          <p className="
                            font-semibold
                            text-gray-900
                            dark:text-white
                          ">
                            {role.name || "Unnamed Role"}
                          </p>


                          <p className="
                            text-xs
                            text-gray-500
                            dark:text-gray-400
                            mt-1
                          ">
                            ID: {role.id}
                          </p>

                        </div>

                      </div>

                    </td>


                    {/* DESCRIPTION */}

                    <td className="p-4">

                      <p className="
                        text-gray-600
                        dark:text-gray-300
                      ">

                        {role.description ||
                          "No description"}

                      </p>

                    </td>


                    {/* PERMISSIONS */}

                    <td className="
                      p-4
                      text-center
                    ">

                      <span className="
                        inline-flex
                        items-center
                        justify-center
                        min-w-10
                        h-10
                        px-3
                        rounded-full
                        bg-green-100
                        dark:bg-green-900/30
                        text-green-700
                        dark:text-green-400
                        font-semibold
                      ">

                        {permissionCount}

                      </span>

                    </td>


                    {/* CREATED */}

                    <td className="
                      p-4
                      text-center
                      whitespace-nowrap
                    ">

                      <span className="
                        text-gray-600
                        dark:text-gray-300
                      ">

                        {role.created_at
                          ? new Date(
                              role.created_at
                            ).toLocaleDateString()
                          : "--"}

                      </span>

                    </td>


                    {/* ACTIONS */}

                    <td className="p-4">

                      <div className="
                        flex
                        justify-center
                        items-center
                        gap-2
                      ">

                        {/* VIEW */}

                        <button
                          type="button"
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
                            transition
                          "
                          title="View Role"
                        >

                          <Eye size={18} />

                        </button>


                        {/* EDIT */}

                        <button
                          type="button"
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
                            transition
                          "
                          title="Edit Role"
                        >

                          <Pencil size={18} />

                        </button>


                        {/* DELETE */}

                        <button
                          type="button"
                          onClick={() =>
                            onDelete?.(role.id)
                          }
                          className="
                            p-3
                            rounded-lg
                            bg-red-100
                            dark:bg-red-900/30
                            text-red-600
                            hover:bg-red-200
                            transition
                          "
                          title="Delete Role"
                        >

                          <Trash2 size={18} />

                        </button>

                      </div>

                    </td>

                  </tr>

                );

              })

            )}

          </tbody>

        </table>

      </div>

    </div>
  );
};

export default RoleTable;