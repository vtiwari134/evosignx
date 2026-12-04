


// import { Search, Download } from "lucide-react";

// const AuditFilters = () => {
//   return (
//     <div className="bg-white dark:bg-[#252B3B] rounded-xl border border-gray-200 dark:border-gray-700 p-5">

//       <div className="grid grid-cols-1 md:grid-cols-5 gap-4">

//         {/* Search */}

//         <div className="relative">

//           <Search
//             size={18}
//             className="absolute left-3 top-3.5 text-gray-400"
//           />

//           <input
//             type="text"
//             placeholder="Search document..."
//             className="
//               w-full
//               pl-10
//               pr-4
//               py-3
//               rounded-lg
//               border
//               border-gray-300
//               dark:border-gray-600
//               bg-white
//               dark:bg-[#1A1F2E]
//               dark:text-white
//               outline-none
//             "
//           />

//         </div>

//         {/* Event */}

//         <select
//           className="
//             rounded-lg
//             border
//             border-gray-300
//             dark:border-gray-600
//             bg-white
//             dark:bg-[#1A1F2E]
//             dark:text-white
//             px-4
//           "
//         >

//           <option>All Events</option>
//           <option>Document Upload</option>
//           <option>Workflow</option>
//           <option>Signature</option>
//           <option>Login</option>
//           <option>OTP</option>

//         </select>

//         {/* Module */}

//         <select
//           className="
//             rounded-lg
//             border
//             border-gray-300
//             dark:border-gray-600
//             bg-white
//             dark:bg-[#1A1F2E]
//             dark:text-white
//             px-4
//           "
//         >

//           <option>All Modules</option>
//           <option>Documents</option>
//           <option>Workflow</option>
//           <option>Users</option>
//           <option>Signatories</option>
//           <option>Authentication</option>

//         </select>

//         {/* Date */}

//         <select
//           className="
//             rounded-lg
//             border
//             border-gray-300
//             dark:border-gray-600
//             bg-white
//             dark:bg-[#1A1F2E]
//             dark:text-white
//             px-4
//           "
//         >

//           <option>Last 24 Hours</option>
//           <option>Last 7 Days</option>
//           <option>Last 30 Days</option>
//           <option>Last 90 Days</option>

//         </select>

//         {/* Export */}

//         <button
//           className="
//             flex
//             justify-center
//             items-center
//             gap-2
//             rounded-lg
//             bg-blue-600
//             hover:bg-blue-700
//             text-white
//             transition
//           "
//         >

//           <Download size={18} />

//           Export Report

//         </button>

//       </div>

//     </div>
//   );
// };

// export default AuditFilters;


import { Search, Download } from "lucide-react";

const AuditFilters = ({
  search,
  setSearch,
  actionFilter,
  setActionFilter,
  resourceFilter,
  setResourceFilter,
  auditLogs,
}) => {

  const exportCSV = () => {

    if (!auditLogs.length) return;

    const headers = [
      "Timestamp",
      "Action",
      "Resource Type",
      "Description",
    ];

    const rows = auditLogs.map((log) => [
      new Date(log.timestamp).toLocaleString(),
      log.action,
      log.resource_type,
      log.description,
    ]);

    const csvContent = [
      headers,
      ...rows,
    ]
      .map((row) =>
        row.map((value) => `"${value}"`).join(",")
      )
      .join("\n");

    const blob = new Blob([csvContent], {
      type: "text/csv;charset=utf-8;",
    });

    const url = window.URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;

    link.setAttribute(
      "download",
      "audit_logs.csv"
    );

    document.body.appendChild(link);

    link.click();

    document.body.removeChild(link);
  };

  return (
    <div className="bg-white dark:bg-[#252B3B] rounded-xl border border-gray-200 dark:border-gray-700 p-5">

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">

        {/* Search */}

        <div className="relative">

          <Search
            size={18}
            className="absolute left-3 top-3.5 text-gray-400"
          />

          <input
            type="text"
            placeholder="Search description..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
            className="
              w-full
              pl-10
              pr-4
              py-3
              rounded-lg
              border
              border-gray-300
              dark:border-gray-600
              bg-white
              dark:bg-[#1A1F2E]
              dark:text-white
              outline-none
            "
          />

        </div>

        {/* Action Filter */}

        <select
          value={actionFilter}
          onChange={(e) =>
            setActionFilter(e.target.value)
          }
          className="
            rounded-lg
            border
            border-gray-300
            dark:border-gray-600
            bg-white
            dark:bg-[#1A1F2E]
            dark:text-white
            px-4
          "
        >

          <option value="ALL">
            All Actions
          </option>

          <option value="CREATE">
            CREATE
          </option>

          <option value="WORKFLOW_LAUNCH">
            WORKFLOW_LAUNCH
          </option>

          <option value="WORKFLOW_CANCEL">
            WORKFLOW_CANCEL
          </option>

        </select>

        {/* Resource Filter */}

        <select
          value={resourceFilter}
          onChange={(e) =>
            setResourceFilter(e.target.value)
          }
          className="
            rounded-lg
            border
            border-gray-300
            dark:border-gray-600
            bg-white
            dark:bg-[#1A1F2E]
            dark:text-white
            px-4
          "
        >

          <option value="ALL">
            All Resources
          </option>

          <option value="workflow">
            Workflow
          </option>

        </select>

        {/* Export */}

        <button
          onClick={exportCSV}
          className="
            flex
            justify-center
            items-center
            gap-2
            rounded-lg
            bg-blue-600
            hover:bg-blue-700
            text-white
            transition
          "
        >

          <Download size={18} />

          Export CSV

        </button>

      </div>

    </div>
  );
};

export default AuditFilters;