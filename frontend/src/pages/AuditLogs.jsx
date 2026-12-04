
// import DashboardLayout from "../layout/DashboardLayout";
// import BackButton from "../components/common/BackButton";

// import AuditStats from "../components/audit/AuditStats";
// import AuditFilters from "../components/audit/AuditFilters";
// import AuditTable from "../components/audit/AuditTable";
// import AuditDetails from "../components/audit/AuditDetails";

// const AuditLogs = () => {

//   return (

//     <DashboardLayout>

//       <div className="max-w-7xl mx-auto">

//         <BackButton />

//         {/* Header */}

//         <div className="mb-8">

//           <h1 className="text-3xl font-bold text-gray-900 dark:text-white">

//             Audit Trail & Compliance Logs

//           </h1>

//           <p className="mt-2 text-gray-500 dark:text-gray-400">

//             View complete audit history of documents, workflows, users and system activities.

//           </p>

//         </div>

//         {/* Statistics */}

//         <AuditStats />

//         {/* Filters */}

//         <div className="mt-8">

//           <AuditFilters />

//         </div>

//         {/* Content */}

//         <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mt-8">

//           <div className="xl:col-span-2">

//             <AuditTable />

//           </div>

//           <AuditDetails />

//         </div>

//       </div>

//     </DashboardLayout>

//   );

// };

// export default AuditLogs;



import { useEffect, useMemo, useState } from "react";

import DashboardLayout from "../layout/DashboardLayout";
import BackButton from "../components/common/BackButton";

import AuditStats from "../components/audit/AuditStats";
import AuditFilters from "../components/audit/AuditFilters";
import AuditTable from "../components/audit/AuditTable";
import AuditDetails from "../components/audit/AuditDetails";

import {
  getAuditLogs,
  getAuditStats,
} from "../api/auditApi";

const AuditLogs = () => {
  const [auditLogs, setAuditLogs] = useState([]);
  const [stats, setStats] = useState(null);

  const [selectedAudit, setSelectedAudit] = useState(null);

  const [loadingLogs, setLoadingLogs] = useState(true);
  const [loadingStats, setLoadingStats] = useState(true);

  const [search, setSearch] = useState("");
  const [actionFilter, setActionFilter] = useState("ALL");
  const [resourceFilter, setResourceFilter] = useState("ALL");

  const [pagination, setPagination] = useState({
    page: 1,
    pageSize: 20,
    totalItems: 0,
    totalPages: 1,
  });

  useEffect(() => {
    loadAuditLogs();
    loadAuditStats();
  }, []);

  const loadAuditLogs = async () => {
    try {
      setLoadingLogs(true);

      const response = await getAuditLogs();

      if (response.success) {
        setAuditLogs(response.data || []);

        setSelectedAudit(response.data?.[0] || null);

        if (response.meta) {
          setPagination({
            page: response.meta.page,
            pageSize: response.meta.page_size,
            totalItems: response.meta.total_items,
            totalPages: response.meta.total_pages,
          });
        }
      }
    } catch (error) {
      console.error("Audit Logs Error:", error);
    } finally {
      setLoadingLogs(false);
    }
  };

  const loadAuditStats = async () => {
    try {
      setLoadingStats(true);

      const response = await getAuditStats();

      if (response.success) {
        setStats(response.data);
      }
    } catch (error) {
      console.error("Audit Stats Error:", error);
    } finally {
      setLoadingStats(false);
    }
  };

  const filteredLogs = useMemo(() => {
    return auditLogs.filter((log) => {
      const matchesSearch =
        log.description
          ?.toLowerCase()
          .includes(search.toLowerCase());

      const matchesAction =
        actionFilter === "ALL"
          ? true
          : log.action === actionFilter;

      const matchesResource =
        resourceFilter === "ALL"
          ? true
          : log.resource_type === resourceFilter;

      return (
        matchesSearch &&
        matchesAction &&
        matchesResource
      );
    });
  }, [
    auditLogs,
    search,
    actionFilter,
    resourceFilter,
  ]);

  return (
    <DashboardLayout>
      <div className="max-w-7xl mx-auto">

        <BackButton />

        {/* Header */}

        <div className="mb-8">

          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Audit Trail & Compliance Logs
          </h1>

          <p className="mt-2 text-gray-500 dark:text-gray-400">
            View complete audit history of workflows and system activities.
          </p>

        </div>

        {/* Stats */}

        <AuditStats
          stats={stats}
          loading={loadingStats}
        />

        {/* Filters */}

        <div className="mt-8">

          <AuditFilters
            search={search}
            setSearch={setSearch}
            actionFilter={actionFilter}
            setActionFilter={setActionFilter}
            resourceFilter={resourceFilter}
            setResourceFilter={setResourceFilter}
            auditLogs={filteredLogs}
          />

        </div>

        {/* Table + Details */}

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mt-8">

          <div className="xl:col-span-2">

            <AuditTable
              audits={filteredLogs}
              loading={loadingLogs}
              selectedAudit={selectedAudit}
              setSelectedAudit={setSelectedAudit}
            />

          </div>

          <AuditDetails
            audit={selectedAudit}
          />

        </div>

        {/* Footer */}

        {!loadingLogs && (
          <div className="mt-6 text-sm text-gray-500 dark:text-gray-400">

            Showing{" "}
            <span className="font-semibold">
              {filteredLogs.length}
            </span>{" "}
            of{" "}
            <span className="font-semibold">
              {pagination.totalItems}
            </span>{" "}
            audit events.

          </div>
        )}

      </div>
    </DashboardLayout>
  );
};

export default AuditLogs;