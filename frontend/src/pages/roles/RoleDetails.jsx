import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Shield,
  Calendar,
  FileText,
} from "lucide-react";
import { toast } from "react-toastify";

import DashboardLayout from "../../layout/DashboardLayout";
import { getRoleById } from "../../api/roleApi";

const RoleDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [role, setRole] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRole();
  }, []);

  const fetchRole = async () => {
    try {
      const res = await getRoleById(id);
      setRole(res.data || res);
    } catch (error) {
      console.error(error);
      toast.error("Failed to load role");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <DashboardLayout>
        <div className="p-6 text-center text-lg">
          Loading...
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>

      <div className="p-6">

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">

          <div className="flex items-center gap-4">

            <button
              onClick={() => navigate("/roles")}
              className="h-10 w-10 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-[#252B3B] hover:bg-gray-100 dark:hover:bg-[#31394D] flex items-center justify-center"
            >
              <ArrowLeft size={20} />
            </button>

            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                Role Details
              </h1>

              <p className="text-gray-500 dark:text-gray-400 mt-1">
                View complete information about this role.
              </p>
            </div>

          </div>

          <div className="hidden md:flex h-14 w-14 rounded-xl bg-blue-100 dark:bg-blue-900/30 items-center justify-center">
            <Shield size={28} className="text-blue-600" />
          </div>

        </div>

        <div className="bg-white dark:bg-[#1A1F2E] rounded-2xl shadow border border-gray-200 dark:border-gray-700 p-8 space-y-8">

          <div>
            <h2 className="text-sm text-gray-500 dark:text-gray-400">
              Role Name
            </h2>

            <p className="text-xl font-semibold text-gray-900 dark:text-white mt-1">
              {role.name}
            </p>
          </div>

          <div>
            <h2 className="text-sm text-gray-500 dark:text-gray-400 flex items-center gap-2">
              <FileText size={16} />
              Description
            </h2>

            <p className="mt-2 text-gray-700 dark:text-gray-300">
              {role.description || "No description available"}
            </p>
          </div>

          <div>
            <h2 className="text-sm text-gray-500 dark:text-gray-400">
              Permissions
            </h2>

            <div className="flex flex-wrap gap-2 mt-3">
              {role.permissions?.length ? (
                role.permissions.map((permission) => (
                  <span
                    key={permission}
                    className="px-3 py-1 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-sm"
                  >
                    {permission}
                  </span>
                ))
              ) : (
                <span className="text-gray-500">
                  No permissions assigned
                </span>
              )}
            </div>
          </div>

          <div>
            <h2 className="text-sm text-gray-500 dark:text-gray-400 flex items-center gap-2">
              <Calendar size={16} />
              Created At
            </h2>

            <p className="mt-2 text-gray-700 dark:text-gray-300">
              {role.created_at
                ? new Date(role.created_at).toLocaleString()
                : "--"}
            </p>
          </div>

        </div>

      </div>

    </DashboardLayout>
  );
};

export default RoleDetails;