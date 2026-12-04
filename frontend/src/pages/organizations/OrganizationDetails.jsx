import { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import { Pencil } from "lucide-react";

import DashboardLayout from "../../layout/DashboardLayout";
import BackButton from "../../components/common/BackButton";
import OrganizationInfo from "../../components/organizations/OrganizationInfo";

import { getOrganization } from "../../api/organizationApi";

const OrganizationDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [organization, setOrganization] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) {
      navigate("/organizations");
      return;
    }

    loadOrganization();
  }, [id]);

  const loadOrganization = async () => {
    try {
      setLoading(true);

      console.log("Getting Organization ID:", id);

      const response = await getOrganization(id);

      console.log(
        "ORGANIZATION DETAILS RESPONSE:",
        response
      );

      console.log(
        "ORGANIZATION DATA:",
        response?.data
      );

      if (!response?.data) {
        alert("Organization details not found.");
        navigate("/organizations");
        return;
      }

      setOrganization(response.data);
    } catch (error) {
      console.error(
        "GET ORGANIZATION ERROR:",
        error
      );

      console.error(
        "ERROR RESPONSE:",
        error.response?.data
      );

      alert(
        error.response?.data?.message ||
          "Unable to load organization details."
      );

      navigate("/organizations");
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="max-w-6xl mx-auto">

        <BackButton />

        {/* Header */}

        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">

          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              Organization Details
            </h1>

            <p className="text-gray-500 dark:text-gray-400 mt-2">
              View complete information about the organization.
            </p>
          </div>

          {organization && (
            <Link
              to={`/organizations/${organization.id}/edit`}
              className="
                flex
                items-center
                justify-center
                gap-2
                bg-blue-600
                hover:bg-blue-700
                text-white
                px-5
                py-3
                rounded-lg
                transition
              "
            >
              <Pencil size={18} />
              Edit Organization
            </Link>
          )}

        </div>

        {/* Loading */}

        {loading && (
          <div className="
            bg-white
            dark:bg-[#252B3B]
            rounded-2xl
            shadow-lg
            p-10
            text-center
          ">
            <p className="
              text-gray-500
              dark:text-gray-400
            ">
              Loading organization details...
            </p>
          </div>
        )}

        {/* Organization */}

        {!loading && organization && (
          <OrganizationInfo
            organization={organization}
          />
        )}

      </div>
    </DashboardLayout>
  );
};

export default OrganizationDetails;