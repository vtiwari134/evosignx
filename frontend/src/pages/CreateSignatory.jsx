import DashboardLayout from "../layout/DashboardLayout";
import BackButton from "../components/common/BackButton";
import SignatoryForm from "../components/signatories/CreateSignatoryForm";

const CreateSignatory = () => {
  return (
    <DashboardLayout>
      <div className="max-w-6xl mx-auto">

        <BackButton />

        <div className="mb-8">

          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Create Signatory
          </h1>

          <p className="mt-2 text-gray-500 dark:text-gray-400">
            Add a new signatory to your organization.
          </p>

        </div>

        <SignatoryForm />

      </div>
    </DashboardLayout>
  );
};

export default CreateSignatory;