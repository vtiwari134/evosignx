

import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ShieldCheck,
} from "lucide-react";
import { toast } from "react-toastify";

import DashboardLayout from "../../layout/DashboardLayout";
import RoleForm from "../../components/roles/RoleForm";

import {
  getRoleById,
  updateRole,
  assignPermissions,
} from "../../api/roleApi";


const EditRole = () => {

  const { id } = useParams();
  const navigate = useNavigate();

  const [role, setRole] = useState(null);

  const [initialPermissions, setInitialPermissions] =
    useState([]);

  const [loading, setLoading] =
    useState(false);

  const [pageLoading, setPageLoading] =
    useState(true);


  /*
  ========================================
  LOAD ROLE
  ========================================
  */

  useEffect(() => {

    if (!id) return;

    fetchRole();

  }, [id]);


  const fetchRole = async () => {

    try {

      setPageLoading(true);

      const response =
        await getRoleById(id);


      console.log(
        "===== GET ROLE RESPONSE ====="
      );

      console.log(response);


      const roleData =
        response?.data || response;


      /*
      ======================================
      SET ROLE DATA
      ======================================
      */

      setRole(roleData);


      /*
      ======================================
      EXTRACT ROLE PERMISSIONS
      ======================================

      Backend response:

      role_permissions: [
        {
          permission_id: 1,
          permission: {...}
        },
        {
          permission_id: 2,
          permission: {...}
        }
      ]

      We only need:

      [1, 2, 3, 4, 5]
      */

      const existingPermissionIds =
        Array.isArray(
          roleData?.role_permissions
        )
          ? roleData.role_permissions
              .map(
                (item) =>
                  Number(item.permission_id)
              )
              .filter(
                (id) =>
                  !Number.isNaN(id)
              )
          : [];


      console.log(
        "===== EXISTING PERMISSIONS ====="
      );

      console.log(
        existingPermissionIds
      );


      setInitialPermissions(
        existingPermissionIds
      );


    } catch (error) {

      console.error(
        "GET ROLE ERROR:",
        error
      );


      toast.error(
        error?.response?.data?.message ||
        "Failed to load role"
      );


    } finally {

      setPageLoading(false);

    }

  };


  /*
  ========================================
  UPDATE ROLE + PERMISSIONS
  ========================================
  */

  const handleUpdate = async (data) => {

    try {

      setLoading(true);


      /*
      ======================================
      Separate permissions from role data
      ======================================
      */

      const {
        permission_ids = [],
        ...roleData
      } = data;


      console.log(
        "===== UPDATE ROLE ====="
      );

      console.log(
        "Role ID:",
        id
      );

      console.log(
        "Role Data:",
        roleData
      );

      console.log(
        "Permission IDs:",
        permission_ids
      );


      /*
      ======================================
      STEP 1
      UPDATE ROLE
      ======================================
      */

      const updateResponse =
        await updateRole(
          id,
          roleData
        );


      console.log(
        "===== UPDATE ROLE RESPONSE ====="
      );

      console.log(
        updateResponse
      );


      /*
      ======================================
      STEP 2
      ASSIGN PERMISSIONS
      ======================================
      */

      const permissionResponse =
        await assignPermissions(
          id,
          permission_ids
        );


      console.log(
        "===== ASSIGN PERMISSIONS RESPONSE ====="
      );

      console.log(
        permissionResponse
      );


      /*
      ======================================
      SUCCESS
      ======================================
      */

      toast.success(
        "Role and permissions updated successfully"
      );


      navigate("/roles");


    } catch (error) {

      console.error(
        "UPDATE ROLE ERROR:",
        error
      );


      const message =
        error?.response?.data?.message ||
        error?.response?.data?.detail ||
        error?.message ||
        "Failed to update role";


      toast.error(message);


    } finally {

      setLoading(false);

    }

  };


  /*
  ========================================
  PAGE LOADING
  ========================================
  */

  if (pageLoading) {

    return (

      <DashboardLayout>

        <div className="
          min-h-[300px]
          flex
          items-center
          justify-center
        ">

          <p className="
            text-lg
            text-gray-600
            dark:text-gray-300
          ">
            Loading role...
          </p>

        </div>

      </DashboardLayout>

    );

  }


  /*
  ========================================
  ROLE NOT FOUND
  ========================================
  */

  if (!role) {

    return (

      <DashboardLayout>

        <div className="
          p-6
          text-center
        ">

          <p className="
            text-gray-600
            dark:text-gray-300
          ">
            Role not found.
          </p>


          <button
            type="button"
            onClick={() =>
              navigate("/roles")
            }
            className="
              mt-4
              px-5
              py-2
              rounded-lg
              bg-blue-600
              text-white
              hover:bg-blue-700
            "
          >
            Back to Roles
          </button>

        </div>

      </DashboardLayout>

    );

  }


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

            <button
              type="button"
              onClick={() =>
                navigate("/roles")
              }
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
                flex
                items-center
                justify-center
              "
            >

              <ArrowLeft size={20} />

            </button>


            <div>

              <h1 className="
                text-3xl
                font-bold
                text-gray-900
                dark:text-white
              ">
                Edit Role
              </h1>


              <p className="
                text-gray-500
                dark:text-gray-400
                mt-1
              ">
                Update role information and permissions.
              </p>

            </div>

          </div>


          <div className="
            hidden
            md:flex
            h-14
            w-14
            rounded-xl
            bg-blue-100
            dark:bg-blue-900/30
            items-center
            justify-center
          ">

            <ShieldCheck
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
            initialData={role}
            initialPermissions={
              initialPermissions
            }
            onSubmit={handleUpdate}
            loading={loading}
          />

        </div>

      </div>

    </DashboardLayout>

  );

};


export default EditRole;