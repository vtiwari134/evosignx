import { useEffect, useState } from "react";
import { Save, X } from "lucide-react";
import { useNavigate } from "react-router-dom";

import PermissionSelector from "./PermissionSelector";


const RoleForm = ({
  initialData = {},
  onSubmit,
  loading = false,
  initialPermissions = [],
}) => {

  const navigate = useNavigate();


  const [formData, setFormData] = useState({
    name: "",
    description: "",
  });


  const [selectedPermissions, setSelectedPermissions] =
    useState([]);


  const [errors, setErrors] = useState({});


  /*
  ========================================
  LOAD INITIAL DATA
  ========================================
  */

  useEffect(() => {

    if (!initialData) return;


    setFormData({
      name: initialData.name ?? "",
      description:
        initialData.description ?? "",
    });

  }, [initialData?.id]);


  /*
  ========================================
  LOAD INITIAL PERMISSIONS
  ========================================
  */

  useEffect(() => {

    setSelectedPermissions(
      (initialPermissions || []).map(
        (id) => Number(id)
      )
    );

  }, [initialData?.id]);


  /*
  ========================================
  VALIDATE
  ========================================
  */

  const validate = () => {

    const newErrors = {};


    if (!formData.name.trim()) {

      newErrors.name =
        "Role name is required";

    }


    if (formData.name.length > 100) {

      newErrors.name =
        "Maximum 100 characters allowed";

    }


    if (formData.description.length > 500) {

      newErrors.description =
        "Maximum 500 characters allowed";

    }


    setErrors(newErrors);


    return (
      Object.keys(newErrors).length === 0
    );
  };


  /*
  ========================================
  HANDLE CHANGE
  ========================================
  */

  const handleChange = (e) => {

    const {
      name,
      value,
    } = e.target;


    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));


    if (errors[name]) {

      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));

    }
  };


  /*
  ========================================
  SUBMIT
  ========================================
  */

  const handleSubmit = (e) => {

    e.preventDefault();


    if (!validate()) return;


    /*
    Send role information AND
    selected permission IDs to
    CreateRole/EditRole.

    The page will handle:

    1. Create/Update Role
    2. Assign Permissions
    */

    onSubmit({
      ...formData,
      permission_ids:
        selectedPermissions,
    });
  };


  return (
    <form
      onSubmit={handleSubmit}
      className="
        bg-white
        dark:bg-[#1A1F2E]
        border
        border-gray-200
        dark:border-gray-700
        rounded-2xl
        shadow-sm
        p-6
        md:p-8
        space-y-8
      "
    >

      {/* ==================================
          ROLE NAME
      =================================== */}

      <div>

        <label className="
          block
          text-sm
          font-semibold
          text-gray-700
          dark:text-gray-300
          mb-2
        ">
          Role Name *
        </label>


        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Enter role name"
          disabled={loading}
          className="
            w-full
            rounded-xl
            border
            border-gray-300
            dark:border-gray-700
            bg-white
            dark:bg-[#252B3B]
            px-4
            py-3
            text-black
            dark:text-white
            placeholder:text-gray-400
            caret-black
            dark:caret-white
            focus:outline-none
            focus:ring-2
            focus:ring-blue-500
            disabled:opacity-50
          "
        />


        {errors.name && (
          <p className="
            mt-2
            text-sm
            text-red-500
          ">
            {errors.name}
          </p>
        )}

      </div>


      {/* ==================================
          DESCRIPTION
      =================================== */}

      <div>

        <div className="
          flex
          justify-between
          mb-2
        ">

          <label className="
            text-sm
            font-semibold
            text-gray-700
            dark:text-gray-300
          ">
            Description
          </label>


          <span className="
            text-xs
            text-gray-500
          ">
            {formData.description.length}/500
          </span>

        </div>


        <textarea
          rows={6}
          name="description"
          value={formData.description}
          onChange={handleChange}
          disabled={loading}
          placeholder="Enter role description..."
          className="
            w-full
            rounded-xl
            border
            border-gray-300
            dark:border-gray-700
            bg-white
            dark:bg-[#252B3B]
            text-gray-900
            dark:text-white
            placeholder:text-gray-400
            px-4
            py-3
            resize-none
            outline-none
            focus:ring-2
            focus:ring-blue-500
            disabled:opacity-50
          "
        />


        {errors.description && (
          <p className="
            mt-2
            text-sm
            text-red-500
          ">
            {errors.description}
          </p>
        )}

      </div>


      {/* ==================================
          PERMISSIONS
      =================================== */}

      <PermissionSelector
        selectedPermissions={
          selectedPermissions
        }
        onChange={
          setSelectedPermissions
        }
        disabled={loading}
      />


      {/* ==================================
          BUTTONS
      =================================== */}

      <div className="
        flex
        flex-col
        sm:flex-row
        justify-end
        gap-3
      ">

        <button
          type="button"
          onClick={() => navigate(-1)}
          disabled={loading}
          className="
            flex
            items-center
            justify-center
            gap-2
            px-6
            py-3
            rounded-xl
            border
            border-gray-300
            dark:border-gray-700
            hover:bg-gray-100
            dark:hover:bg-[#252B3B]
            transition
            disabled:opacity-50
          "
        >

          <X size={18} />

          Cancel

        </button>


        <button
          type="submit"
          disabled={loading}
          className="
            flex
            items-center
            justify-center
            gap-2
            px-6
            py-3
            rounded-xl
            bg-blue-600
            hover:bg-blue-700
            disabled:bg-gray-400
            text-white
            transition
          "
        >

          <Save size={18} />

          {loading
            ? "Saving..."
            : "Save Role"}

        </button>

      </div>

    </form>
  );
};


export default RoleForm;