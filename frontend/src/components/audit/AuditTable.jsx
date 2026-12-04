
// import { Eye } from "lucide-react";

// const audits = [
//   {
//     id: 1,
//     timestamp: "29 Jun 2026 10:45",
//     document: "Employment_Agreement.pdf",
//     module: "Workflow",
//     user: "Abhinav Singh",
//     event: "Signature Completed",
//     status: "Success",
//   },
//   {
//     id: 2,
//     timestamp: "29 Jun 2026 11:10",
//     document: "Offer_Letter.pdf",
//     module: "Document",
//     user: "Rahul Sharma",
//     event: "Uploaded",
//     status: "Success",
//   },
//   {
//     id: 3,
//     timestamp: "29 Jun 2026 11:25",
//     document: "NDA.pdf",
//     module: "Authentication",
//     user: "Priya Nair",
//     event: "OTP Failed",
//     status: "Failed",
//   },
// ];

// const AuditTable = () => {
//   return (
//     <div className="bg-white dark:bg-[#252B3B] rounded-xl shadow border border-gray-200 dark:border-gray-700 overflow-hidden">

//       {/* Horizontal Scroll */}

//       <div className="overflow-x-auto">

//         <table className="w-full min-w-[1150px]">

//           <thead className="bg-gray-100 dark:bg-[#1A1F2E]">

//             <tr>

//               <th className="p-4 text-left whitespace-nowrap dark:text-white">
//                 Timestamp
//               </th>

//               <th className="p-4 text-left whitespace-nowrap dark:text-white">
//                 Document
//               </th>

//               <th className="p-4 text-left whitespace-nowrap dark:text-white">
//                 Module
//               </th>

//               <th className="p-4 text-left whitespace-nowrap dark:text-white">
//                 User
//               </th>

//               <th className="p-4 text-left whitespace-nowrap dark:text-white">
//                 Event
//               </th>

//               <th className="p-4 text-left whitespace-nowrap dark:text-white">
//                 Status
//               </th>

//               <th className="w-24 p-4 text-center whitespace-nowrap dark:text-white">
//                 Action
//               </th>

//             </tr>

//           </thead>

//           <tbody>

//             {audits.map((audit) => (

//               <tr
//                 key={audit.id}
//                 className="border-t border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-[#31384B] transition"
//               >

//                 <td className="p-4 whitespace-nowrap dark:text-white">

//                   {audit.timestamp}

//                 </td>

//                 <td className="p-4 whitespace-nowrap dark:text-gray-300">

//                   {audit.document}

//                 </td>

//                 <td className="p-4 whitespace-nowrap">

//                   <span className="px-3 py-1 rounded-full bg-indigo-100 text-indigo-700 text-sm">

//                     {audit.module}

//                   </span>

//                 </td>

//                 <td className="p-4 whitespace-nowrap dark:text-gray-300">

//                   {audit.user}

//                 </td>

//                 <td className="p-4 whitespace-nowrap dark:text-gray-300">

//                   {audit.event}

//                 </td>

//                 <td className="p-4 whitespace-nowrap">

//                   <span
//                     className={`px-3 py-1 rounded-full text-sm font-medium ${
//                       audit.status === "Success"
//                         ? "bg-green-100 text-green-700"
//                         : "bg-red-100 text-red-700"
//                     }`}
//                   >

//                     {audit.status}

//                   </span>

//                 </td>

//                 <td className="w-24 p-4 text-center">

//                   <button
//                     className="
//                     p-2
//                     rounded-lg
//                     hover:bg-blue-100
//                     dark:hover:bg-blue-900/30
//                     transition
//                     "
//                   >

//                     <Eye
//                       size={18}
//                       className="text-blue-600 hover:text-blue-800"
//                     />

//                   </button>

//                 </td>

//               </tr>

//             ))}

//           </tbody>

//         </table>

//       </div>

//     </div>
//   );
// };

// export default AuditTable;


import { Eye, Loader2, FileSearch } from "lucide-react";

const actionColors = {
  CREATE:
    "bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400",

  WORKFLOW_LAUNCH:
    "bg-blue-100 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400",

  WORKFLOW_CANCEL:
    "bg-red-100 text-red-700 dark:bg-red-900/20 dark:text-red-400",
};

const resourceColors = {
  workflow:
    "bg-indigo-100 text-indigo-700 dark:bg-indigo-900/20 dark:text-indigo-400",
};

const AuditTable = ({
  audits,
  loading,
  selectedAudit,
  setSelectedAudit,
}) => {
  if (loading) {
    return (
      <div className="bg-white dark:bg-[#252B3B] rounded-xl border border-gray-200 dark:border-gray-700 p-12">

        <div className="flex flex-col items-center justify-center gap-3">

          <Loader2
            className="animate-spin text-blue-600"
            size={34}
          />

          <p className="text-gray-500 dark:text-gray-400">
            Loading audit logs...
          </p>

        </div>

      </div>
    );
  }

  if (!audits.length) {
    return (
      <div className="bg-white dark:bg-[#252B3B] rounded-xl border border-gray-200 dark:border-gray-700 p-12">

        <div className="flex flex-col items-center justify-center gap-4">

          <FileSearch
            size={50}
            className="text-gray-400"
          />

          <h2 className="text-xl font-semibold dark:text-white">
            No Audit Logs Found
          </h2>

          <p className="text-gray-500 dark:text-gray-400">
            There are no audit records matching your filters.
          </p>

        </div>

      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-[#252B3B] rounded-xl shadow border border-gray-200 dark:border-gray-700 overflow-hidden">

      <div className="overflow-x-auto">

        <table className="w-full min-w-[850px]">

          <thead className="bg-gray-100 dark:bg-[#1A1F2E]">

            <tr>

              <th className="p-4 text-left dark:text-white">
                Timestamp
              </th>

              <th className="p-4 text-left dark:text-white">
                Action
              </th>

              <th className="p-4 text-left dark:text-white">
                Resource
              </th>

              <th className="p-4 text-left dark:text-white">
                Description
              </th>

              <th className="p-4 text-center dark:text-white w-24">
                View
              </th>

            </tr>

          </thead>

          <tbody>

            {audits.map((audit) => (

              <tr
                key={audit.id}
                onClick={() =>
                  setSelectedAudit(audit)
                }
                className={`

                  border-t
                  border-gray-200
                  dark:border-gray-700
                  cursor-pointer
                  transition

                  ${
                    selectedAudit?.id === audit.id
                      ? "bg-blue-50 dark:bg-blue-900/20"
                      : "hover:bg-gray-50 dark:hover:bg-[#31384B]"
                  }

                `}
              >

                {/* Timestamp */}

                <td className="p-4 whitespace-nowrap">

                  <div className="flex flex-col">

                    <span className="font-medium dark:text-white">

                      {new Date(
                        audit.timestamp
                      ).toLocaleDateString()}

                    </span>

                    <span className="text-xs text-gray-500">

                      {new Date(
                        audit.timestamp
                      ).toLocaleTimeString()}

                    </span>

                  </div>

                </td>

                {/* Action */}

                <td className="p-4">

                  <span
                    className={`
                      px-3
                      py-1
                      rounded-full
                      text-xs
                      font-semibold
                      ${
                        actionColors[audit.action] ||
                        "bg-gray-100 text-gray-700"
                      }
                    `}
                  >
                    {audit.action}
                  </span>

                </td>

                {/* Resource */}

                <td className="p-4">

                  <span
                    className={`
                      px-3
                      py-1
                      rounded-full
                      text-xs
                      font-semibold
                      ${
                        resourceColors[
                          audit.resource_type
                        ] ||
                        "bg-gray-100 text-gray-700"
                      }
                    `}
                  >
                    {audit.resource_type}
                  </span>

                </td>

                {/* Description */}

                <td className="p-4 max-w-md">

                  <p className="dark:text-gray-300 line-clamp-2">

                    {audit.description}

                  </p>

                </td>

                {/* View */}

                <td className="p-4 text-center">

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedAudit(audit);
                    }}
                    className="
                      p-2
                      rounded-lg
                      hover:bg-blue-100
                      dark:hover:bg-blue-900/30
                      transition
                    "
                  >

                    <Eye
                      size={18}
                      className="text-blue-600"
                    />

                  </button>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
};

export default AuditTable;