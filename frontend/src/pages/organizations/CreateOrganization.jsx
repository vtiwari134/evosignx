import DashboardLayout from "../../layout/DashboardLayout";
import BackButton from "../../components/common/BackButton";
import OrganizationForm from "../../components/organizations/OrganizationForm";

const CreateOrganization = () => {

  return (
    <DashboardLayout>

      <div className="max-w-5xl mx-auto">

        <BackButton />

        <div className="mb-8">

          <h1 className="
            text-3xl
            font-bold
            text-gray-900
            dark:text-white
          ">
            Create Organization
          </h1>

          <p className="
            text-gray-500
            dark:text-gray-400
            mt-2
          ">
            Create a new organization.
          </p>

        </div>

        <OrganizationForm mode="create" />

      </div>

    </DashboardLayout>
  );
};

export default CreateOrganization;