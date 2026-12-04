import DashboardLayout from "../layout/DashboardLayout";
import BackButton from "../components/common/BackButton";
import UserForm from "../components/users/UserForm";

const CreateUser = () => {

  return (

    <DashboardLayout>

      <div className="max-w-5xl mx-auto">

        <BackButton />

        <h1
          className="
          text-3xl
          font-bold
          text-gray-900
          dark:text-white
          mb-8
          "
        >
          Create User
        </h1>

        <UserForm />

      </div>

    </DashboardLayout>

  );

};

export default CreateUser;