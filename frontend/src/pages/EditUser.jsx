import DashboardLayout from "../layout/DashboardLayout";
import BackButton from "../components/common/BackButton";
import EditUserForm from "../components/users/EditUserForm";

const EditUser = () => {
  return (
    <DashboardLayout>

      <div className="max-w-5xl mx-auto">

        <BackButton />

        <div className="mb-8">

          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Edit User
          </h1>

          <p className="text-gray-500 dark:text-gray-400 mt-2">
            Update user information.
          </p>

        </div>

        <EditUserForm />

      </div>

    </DashboardLayout>
  );
};

export default EditUser;