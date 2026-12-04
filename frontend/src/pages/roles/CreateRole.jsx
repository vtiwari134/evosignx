import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, ShieldPlus } from "lucide-react";
import { toast } from "react-toastify";

import DashboardLayout from "../../layout/DashboardLayout";
import RoleForm from "../../components/roles/RoleForm";

import {
  createRole,
  assignPermissions,
} from "../../api/roleApi";


const CreateRole = () => {

  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);


  /*
  ========================================
  CREATE ROLE
  ========================================
  */

  const handleCreate = async (data) => {

    try {

      setLoading(true);


      /*
      --------------------------------------
      Separate permission_ids from role data
      --------------------------------------
      */

      const {
        permission_ids = [],
        ...roleData
      } = data;


      console.log(
        "===== CREATE ROLE ====="
      );

      console.log("Role Data:", roleData);

      console.log(
        "Selected Permissions:",
        permission_ids
      );


      /*
      --------------------------------------
      STEP 1
      Create the role
      --------------------------------------
      */

      const roleResponse =
        await createRole(roleData);


      console.log(
        "CREATE ROLE RESPONSE:",
        roleResponse
      );


      /*
      Backend response:

      {
        success: true,
        message: "...",
        data: {
          id: "...",
          name: "...",
          ...
        }
      }
      */

      const createdRole =
        roleResponse?.data;


      const roleId =
        createdRole?.id;


      /*
      --------------------------------------
      Make sure role ID exists
      --------------------------------------
      */

      if (!roleId) {

        console.error(
          "Role created but ID was not returned:",
          roleResponse
        );

        throw new Error(
          "Role was created but role ID was not returned."
        );
      }


      console.log(
        "NEW ROLE ID:",
        roleId
      );


      /*
      --------------------------------------
      STEP 2
      Assign permissions
      --------------------------------------
      */

      const permissionResponse =
        await assignPermissions(
          roleId,
          permission_ids
        );


      console.log(
        "ASSIGN PERMISSIONS RESPONSE:",
        permissionResponse
      );


      /*
      --------------------------------------
      SUCCESS
      --------------------------------------
      */

      toast.success(
        "Role and permissions created successfully"
      );


      navigate("/roles");


    } catch (error) {

      console.error(
        "CREATE ROLE ERROR:",
        error
      );


      /*
      Show backend error if available
      */

      const message =
        error?.response?.data?.message ||
        error?.response?.data?.detail ||
        error?.message ||
        "Failed to create role";


      toast.error(message);


    } finally {

      setLoading(false);

    }

  };


  return (

    <DashboardLayout>

      <div className="p-6">

        {/* ==================================
            HEADER
        =================================== */}

        <div className="
          flex
          flex-col
          sm:flex-row
          sm:items-center
          sm:justify-between
          gap-4
          mb-6
        ">

          <div className="
            flex
            items-center
            gap-4
          ">

            {/* Back Button */}

            <button
              type="button"
              onClick={() => navigate("/roles")}
              className="
                h-10
                w-10
                rounded-lg
                border
                border-gray-300
                dark:border-gray-700
                bg-white
                dark:bg-[#252B3B]
                hover:bg-gray-100
                dark:hover:bg-[#31394D]
                transition
                flex
                items-center
                justify-center
              "
            >

              <ArrowLeft size={20} />

            </button>


            {/* Title */}

            <div>

              <h1 className="
                text-3xl
                font-bold
                text-gray-900
                dark:text-white
              ">
                Create Role
              </h1>


              <p className="
                text-gray-500
                dark:text-gray-400
                mt-1
              ">
                Add a new role and assign permissions.
              </p>

            </div>

          </div>


          {/* Header Icon */}

          <div className="
            hidden
            md:flex
            items-center
            justify-center
            h-14
            w-14
            rounded-xl
            bg-blue-100
            dark:bg-blue-900/30
          ">

            <ShieldPlus
              size={28}
              className="text-blue-600"
            />

          </div>

        </div>


        {/* ==================================
            FORM
        =================================== */}

        <div className="max-w-3xl">

          <RoleForm
            onSubmit={handleCreate}
            loading={loading}
          />

        </div>

      </div>

    </DashboardLayout>

  );

};


export default CreateRole;