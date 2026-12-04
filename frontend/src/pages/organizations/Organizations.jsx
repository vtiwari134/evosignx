import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Plus } from "lucide-react";

import DashboardLayout from "../../layout/DashboardLayout";
import BackButton from "../../components/common/BackButton";
import OrganizationTable from "../../components/organizations/OrganizationTable";

import { getOrganizations } from "../../api/organizationApi";

const Organizations = () => {
  const [organizations, setOrganizations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadOrganizations();
  }, []);

  const loadOrganizations = async () => {
    try {
      setLoading(true);

      const response = await getOrganizations();

      console.log(
        "ORGANIZATIONS API RESPONSE:",
        response
      );

      console.log(
        "ORGANIZATIONS:",
        response?.data
      );

      setOrganizations(response?.data || []);
    } catch (error) {
      console.error(
        "ORGANIZATION API ERROR:",
        error
      );

      alert("Unable to load organizations.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="max-w-7xl mx-auto">

        <BackButton />

        {/* Header */}

        <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">

          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              Organization Management
            </h1>

            <p className="text-gray-500 dark:text-gray-400 mt-2">
              Manage organizations in your system.
            </p>
          </div>

          <Link
            to="/organizations/create"
            className="
              flex
              items-center
              gap-2
              bg-blue-600
              hover:bg-blue-700
              text-white
              px-5
              py-3
              rounded-lg
              shadow-md
              transition
            "
          >
            <Plus size={20} />

            Create Organization
          </Link>

        </div>

        {/* Organization Table */}

        <OrganizationTable
          organizations={organizations}
          loadOrganizations={loadOrganizations}
          loading={loading}
        />

      </div>
    </DashboardLayout>
  );
};

export default Organizations;