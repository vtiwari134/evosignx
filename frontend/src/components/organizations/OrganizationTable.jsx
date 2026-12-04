// import {
//   Eye,
//   Pencil,
//   Trash2,
// } from "lucide-react";

// import { Link } from "react-router-dom";

// import {
//   deleteOrganization,
// } from "../../api/organizationApi";

// const OrganizationTable = ({
//   organizations,
//   loadOrganizations,
//   loading,
// }) => {

//   const handleDelete = async (id) => {

//     const confirmDelete = window.confirm(
//       "Are you sure you want to delete this organization?"
//     );

//     if (!confirmDelete) {
//       return;
//     }

//     try {

//       await deleteOrganization(id);

//       alert(
//         "Organization deleted successfully."
//       );

//       await loadOrganizations();

//     } catch (error) {

//       console.error(
//         "DELETE ORGANIZATION ERROR:",
//         error
//       );

//       alert(
//         "Failed to delete organization."
//       );

//     }
//   };


//   if (loading) {
//     return (
//       <div className="
//         bg-white
//         dark:bg-[#252B3B]
//         rounded-xl
//         shadow
//         p-8
//         text-center
//         text-gray-500
//         dark:text-gray-400
//       ">
//         Loading organizations...
//       </div>
//     );
//   }


//   return (
//     <div className="
//       bg-white
//       dark:bg-[#252B3B]
//       rounded-xl
//       shadow
//       overflow-hidden
//     ">

//       <div className="overflow-x-auto">

//         <table className="w-full">

//           <thead className="
//             bg-gray-100
//             dark:bg-[#1A1F2E]
//           ">

//             <tr>

//               <th className="
//                 text-left
//                 p-4
//                 dark:text-white
//               ">
//                 Organization
//               </th>

//               <th className="
//                 text-left
//                 p-4
//                 dark:text-white
//               ">
//                 Email
//               </th>

//               <th className="
//                 text-left
//                 p-4
//                 dark:text-white
//               ">
//                 Phone
//               </th>

//               <th className="
//                 text-left
//                 p-4
//                 dark:text-white
//               ">
//                 Location
//               </th>

//               <th className="
//                 text-center
//                 p-4
//                 dark:text-white
//               ">
//                 Actions
//               </th>

//             </tr>

//           </thead>


//           <tbody>

//             {organizations.length > 0 ? (

//               organizations.map((organization) => (

//                 <tr
//                   key={organization.id}
//                   className="
//                     border-t
//                     border-gray-200
//                     dark:border-gray-700
//                     hover:bg-gray-50
//                     dark:hover:bg-[#31384B]
//                     transition
//                   "
//                 >

//                   {/* Organization */}

//                   <td className="
//                     p-4
//                     text-gray-900
//                     dark:text-white
//                     font-medium
//                   ">

//                     <div>

//                       <p>
//                         {organization.name || "-"}
//                       </p>

//                       {organization.code && (
//                         <p className="
//                           text-sm
//                           text-gray-500
//                           dark:text-gray-400
//                           mt-1
//                         ">
//                           {organization.code}
//                         </p>
//                       )}

//                     </div>

//                   </td>


//                   {/* Email */}

//                   <td className="
//                     p-4
//                     text-gray-700
//                     dark:text-gray-300
//                   ">
//                     {organization.email || "-"}
//                   </td>


//                   {/* Phone */}

//                   <td className="
//                     p-4
//                     text-gray-700
//                     dark:text-gray-300
//                   ">
//                     {organization.phone || "-"}
//                   </td>


//                   {/* Location */}

//                   <td className="
//                     p-4
//                     text-gray-700
//                     dark:text-gray-300
//                   ">

//                     {[
//                       organization.city,
//                       organization.state,
//                       organization.country,
//                     ]
//                       .filter(Boolean)
//                       .join(", ") || "-"}

//                   </td>


//                   {/* Actions */}

//                   <td className="p-4">

//                     <div className="
//                       flex
//                       justify-center
//                       items-center
//                       gap-4
//                     ">

//                       {/* View */}

//                       <Link
//                         to={`/organizations/${organization.id}`}
//                         title="View Organization"
//                       >
//                         <Eye
//                           size={18}
//                           className="
//                             text-blue-600
//                             hover:text-blue-800
//                             transition
//                           "
//                         />
//                       </Link>


//                       {/* Edit */}

//                       <Link
//                         to={`/organizations/${organization.id}/edit`}
//                         title="Edit Organization"
//                       >
//                         <Pencil
//                           size={18}
//                           className="
//                             text-green-600
//                             hover:text-green-800
//                             transition
//                           "
//                         />
//                       </Link>


//                       {/* Delete */}

//                       <button
//                         type="button"
//                         title="Delete Organization"
//                         onClick={() =>
//                           handleDelete(
//                             organization.id
//                           )
//                         }
//                       >
//                         <Trash2
//                           size={18}
//                           className="
//                             text-red-600
//                             hover:text-red-800
//                             transition
//                           "
//                         />
//                       </button>

//                     </div>

//                   </td>

//                 </tr>

//               ))

//             ) : (

//               <tr>

//                 <td
//                   colSpan="5"
//                   className="
//                     text-center
//                     py-8
//                     text-gray-500
//                     dark:text-gray-400
//                   "
//                 >
//                   No organizations found.
//                 </td>

//               </tr>

//             )}

//           </tbody>

//         </table>

//       </div>

//     </div>
//   );
// };

// export default OrganizationTable;

import {
  Eye,
  Pencil,
  Trash2,
} from "lucide-react";

import { Link } from "react-router-dom";

import {
  deleteOrganization,
} from "../../api/organizationApi";

const OrganizationTable = ({
  organizations,
  loadOrganizations,
  loading,
}) => {

  const handleDelete = async (id) => {

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this organization?"
    );

    if (!confirmDelete) return;

    try {

      console.log(
        "Deleting Organization ID:",
        id
      );

      const response =
        await deleteOrganization(id);

      console.log(
        "DELETE ORGANIZATION RESPONSE:",
        response
      );

      alert(
        "Organization deleted successfully."
      );

      await loadOrganizations();

    } catch (error) {

      console.error(
        "DELETE ORGANIZATION ERROR:",
        error
      );

      console.error(
        "ERROR RESPONSE:",
        error.response?.data
      );

      alert(
        error.response?.data?.message ||
        "Failed to delete organization."
      );
    }
  };


  if (loading) {

    return (
      <div className="
        bg-white
        dark:bg-[#252B3B]
        rounded-xl
        shadow
        p-8
        text-center
        text-gray-500
        dark:text-gray-400
      ">
        Loading organizations...
      </div>
    );

  }


  return (
    <div className="
      bg-white
      dark:bg-[#252B3B]
      rounded-xl
      shadow
      overflow-hidden
    ">

      <div className="overflow-x-auto">

        <table className="w-full">

          <thead className="
            bg-gray-100
            dark:bg-[#1A1F2E]
          ">

            <tr>

              <th className="
                text-left
                p-4
                dark:text-white
              ">
                Organization
              </th>

              <th className="
                text-left
                p-4
                dark:text-white
              ">
                Code
              </th>

              <th className="
                text-left
                p-4
                dark:text-white
              ">
                Status
              </th>

              <th className="
                text-center
                p-4
                dark:text-white
              ">
                Actions
              </th>

            </tr>

          </thead>


          <tbody>

            {organizations.length > 0 ? (

              organizations.map((organization) => (

                <tr
                  key={organization.id}
                  className="
                    border-t
                    border-gray-200
                    dark:border-gray-700
                    hover:bg-gray-50
                    dark:hover:bg-[#31384B]
                    transition
                  "
                >

                  {/* Name */}

                  <td className="
                    p-4
                    text-gray-900
                    dark:text-white
                    font-medium
                  ">

                    {organization.name || "-"}

                  </td>


                  {/* Code */}

                  <td className="
                    p-4
                    text-gray-700
                    dark:text-gray-300
                  ">

                    {organization.code || "-"}

                  </td>


                  {/* Status */}

                  <td className="p-4">

                    <span
                      className={`
                        px-3
                        py-1
                        rounded-full
                        text-sm
                        font-medium
                        ${
                          organization.is_active
                            ? "bg-green-100 text-green-700"
                            : "bg-red-100 text-red-700"
                        }
                      `}
                    >

                      {organization.is_active
                        ? "Active"
                        : "Inactive"}

                    </span>

                  </td>


                  {/* Actions */}

                  <td className="p-4">

                    <div className="
                      flex
                      justify-center
                      items-center
                      gap-4
                    ">

                      <Link
                        to={`/organizations/${organization.id}`}
                        title="View Organization"
                      >

                        <Eye
                          size={18}
                          className="
                            text-blue-600
                            hover:text-blue-800
                            transition
                          "
                        />

                      </Link>


                      <Link
                        to={`/organizations/${organization.id}/edit`}
                        title="Edit Organization"
                      >

                        <Pencil
                          size={18}
                          className="
                            text-green-600
                            hover:text-green-800
                            transition
                          "
                        />

                      </Link>


                      <button
                        type="button"
                        title="Delete Organization"
                        onClick={() =>
                          handleDelete(
                            organization.id
                          )
                        }
                      >

                        <Trash2
                          size={18}
                          className="
                            text-red-600
                            hover:text-red-800
                            transition
                          "
                        />

                      </button>

                    </div>

                  </td>

                </tr>

              ))

            ) : (

              <tr>

                <td
                  colSpan="4"
                  className="
                    text-center
                    py-8
                    text-gray-500
                    dark:text-gray-400
                  "
                >
                  No organizations found.
                </td>

              </tr>

            )}

          </tbody>

        </table>

      </div>

    </div>
  );
};

export default OrganizationTable;