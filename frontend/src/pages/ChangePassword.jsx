import DashboardLayout from "../layout/DashboardLayout";
import BackButton from "../components/common/BackButton";
import ChangePasswordForm from "../components/users/ChangePasswordForm";

const ChangePassword = () => {
  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto">

        <BackButton />

        <div className="mb-8">

          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Change Password
          </h1>

          <p className="text-gray-500 dark:text-gray-400 mt-2">
            Update your account password.
          </p>

        </div>

        <ChangePasswordForm />

      </div>
    </DashboardLayout>
  );
};

export default ChangePassword;