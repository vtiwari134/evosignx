import { useEffect, useMemo, useState } from "react";
import {
  Check,
  ChevronDown,
  ChevronUp,
  Loader2,
  ShieldCheck,
} from "lucide-react";

import { getPermissions } from "../../api/roleApi";


const PermissionSelector = ({
  selectedPermissions = [],
  onChange,
  disabled = false,
}) => {

  const [permissions, setPermissions] = useState([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  const [openModules, setOpenModules] = useState({});


  /*
  ========================================
  LOAD PERMISSIONS
  ========================================
  */

  useEffect(() => {
    loadPermissions();
  }, []);


  const loadPermissions = async () => {

    try {

      setLoading(true);

      setError("");

      const response =
        await getPermissions();

      console.log(
        "===== PERMISSIONS RESPONSE ====="
      );

      console.log(response);


      const permissionData =
        response?.data || [];

      /*
      Backend currently returns IDs
      as strings.

      Convert them to numbers because
      PUT API expects integers.
      */

      const normalizedPermissions =
        permissionData.map((permission) => ({
          ...permission,
          id: Number(permission.id),
        }));


      setPermissions(
        normalizedPermissions
      );


      /*
      Open all modules initially
      */

      const modules = {};

      normalizedPermissions.forEach(
        (permission) => {
          modules[permission.module] = true;
        }
      );

      setOpenModules(modules);

    } catch (err) {

      console.error(
        "GET PERMISSIONS ERROR:",
        err
      );

      setError(
        err.response?.data?.message ||
        "Unable to load permissions."
      );

    } finally {

      setLoading(false);

    }
  };


  /*
  ========================================
  GROUP BY MODULE
  ========================================
  */

  const groupedPermissions = useMemo(() => {

    return permissions.reduce(
      (groups, permission) => {

        const module =
          permission.module || "Other";

        if (!groups[module]) {
          groups[module] = [];
        }

        groups[module].push(permission);

        return groups;

      },
      {}
    );

  }, [permissions]);


  /*
  ========================================
  SELECTED IDS
  ========================================
  */

  const selectedIds = selectedPermissions.map(
    (id) => Number(id)
  );


  /*
  ========================================
  TOGGLE PERMISSION
  ========================================
  */

  const togglePermission = (
    permissionId
  ) => {

    const numericId =
      Number(permissionId);

    let updated;

    if (selectedIds.includes(numericId)) {

      updated = selectedIds.filter(
        (id) => id !== numericId
      );

    } else {

      updated = [
        ...selectedIds,
        numericId,
      ];

    }

    onChange?.(updated);
  };


  /*
  ========================================
  TOGGLE MODULE
  ========================================
  */

  const toggleModule = (module) => {

    setOpenModules((prev) => ({
      ...prev,
      [module]: !prev[module],
    }));
  };


  /*
  ========================================
  SELECT ALL
  ========================================
  */

  const selectAll = () => {

    const allIds = permissions.map(
      (permission) => Number(permission.id)
    );

    onChange?.(allIds);
  };


  /*
  ========================================
  CLEAR ALL
  ========================================
  */

  const clearAll = () => {

    onChange?.([]);

  };


  /*
  ========================================
  MODULE SELECT ALL
  ========================================
  */

  const selectModule = (
    modulePermissions
  ) => {

    const moduleIds =
      modulePermissions.map(
        (permission) =>
          Number(permission.id)
      );


    const allSelected =
      moduleIds.every(
        (id) => selectedIds.includes(id)
      );


    let updated;


    if (allSelected) {

      updated = selectedIds.filter(
        (id) => !moduleIds.includes(id)
      );

    } else {

      updated = [
        ...new Set([
          ...selectedIds,
          ...moduleIds,
        ]),
      ];

    }

    onChange?.(updated);
  };


  /*
  ========================================
  LOADING
  ========================================
  */

  if (loading) {

    return (
      <div className="
        bg-white
        dark:bg-[#1A1F2E]
        border
        border-gray-200
        dark:border-gray-700
        rounded-2xl
        p-8
      ">

        <div className="
          flex
          items-center
          justify-center
          gap-3
          text-gray-500
          dark:text-gray-400
        ">

          <Loader2
            size={22}
            className="animate-spin text-blue-600"
          />

          Loading permissions...

        </div>

      </div>
    );
  }


  /*
  ========================================
  ERROR
  ========================================
  */

  if (error) {

    return (
      <div className="
        bg-white
        dark:bg-[#1A1F2E]
        border
        border-red-200
        dark:border-red-900
        rounded-2xl
        p-6
      ">

        <p className="
          text-red-600
          dark:text-red-400
        ">
          {error}
        </p>

        <button
          type="button"
          onClick={loadPermissions}
          className="
            mt-4
            px-4
            py-2
            rounded-lg
            bg-blue-600
            text-white
            hover:bg-blue-700
          "
        >
          Try Again
        </button>

      </div>
    );
  }


  return (
    <div className="
      bg-white
      dark:bg-[#1A1F2E]
      border
      border-gray-200
      dark:border-gray-700
      rounded-2xl
      shadow-sm
      overflow-hidden
    ">

      {/* ==================================
          HEADER
      =================================== */}

      <div className="
        p-6
        border-b
        border-gray-200
        dark:border-gray-700
      ">

        <div className="
          flex
          flex-col
          sm:flex-row
          sm:items-center
          sm:justify-between
          gap-4
        ">

          <div className="
            flex
            items-center
            gap-3
          ">

            <div className="
              w-10
              h-10
              rounded-lg
              bg-blue-100
              dark:bg-blue-900/20
              flex
              items-center
              justify-center
            ">

              <ShieldCheck
                size={21}
                className="text-blue-600"
              />

            </div>

            <div>

              <h2 className="
                text-xl
                font-bold
                text-gray-900
                dark:text-white
              ">
                Permissions
              </h2>

              <p className="
                text-sm
                text-gray-500
                dark:text-gray-400
                mt-1
              ">
                Select permissions for this role.
              </p>

            </div>

          </div>


          {/* Selected count */}

          <div className="
            text-sm
            text-gray-500
            dark:text-gray-400
          ">

            <span className="
              font-semibold
              text-blue-600
            ">
              {selectedIds.length}
            </span>

            {" "}of{" "}

            <span className="font-semibold">
              {permissions.length}
            </span>

            {" "}selected

          </div>

        </div>


        {/* Select / Clear */}

        <div className="
          flex
          gap-3
          mt-5
        ">

          <button
            type="button"
            onClick={selectAll}
            disabled={disabled}
            className="
              px-4
              py-2
              rounded-lg
              text-sm
              font-medium
              bg-blue-50
              text-blue-600
              hover:bg-blue-100
              dark:bg-blue-900/20
              dark:hover:bg-blue-900/30
              disabled:opacity-50
            "
          >
            Select All
          </button>


          <button
            type="button"
            onClick={clearAll}
            disabled={disabled}
            className="
              px-4
              py-2
              rounded-lg
              text-sm
              font-medium
              bg-gray-100
              text-gray-600
              hover:bg-gray-200
              dark:bg-gray-800
              dark:text-gray-300
              dark:hover:bg-gray-700
              disabled:opacity-50
            "
          >
            Clear All
          </button>

        </div>

      </div>


      {/* ==================================
          MODULES
      =================================== */}

      <div className="p-6 space-y-4">

        {Object.entries(
          groupedPermissions
        ).map(
          ([
            module,
            modulePermissions,
          ]) => {

            const moduleIds =
              modulePermissions.map(
                (permission) =>
                  Number(permission.id)
              );


            const selectedCount =
              moduleIds.filter(
                (id) =>
                  selectedIds.includes(id)
              ).length;


            const allSelected =
              moduleIds.length > 0 &&
              selectedCount ===
                moduleIds.length;


            const isOpen =
              openModules[module];


            return (
              <div
                key={module}
                className="
                  border
                  border-gray-200
                  dark:border-gray-700
                  rounded-xl
                  overflow-hidden
                "
              >

                {/* Module header */}

                <div className="
                  flex
                  items-center
                  justify-between
                  px-4
                  py-3
                  bg-gray-50
                  dark:bg-[#252B3B]
                ">

                  <button
                    type="button"
                    onClick={() =>
                      toggleModule(module)
                    }
                    className="
                      flex
                      items-center
                      gap-3
                      flex-1
                      text-left
                    "
                  >

                    {isOpen ? (
                      <ChevronUp
                        size={18}
                        className="text-gray-500"
                      />
                    ) : (
                      <ChevronDown
                        size={18}
                        className="text-gray-500"
                      />
                    )}


                    <span className="
                      font-semibold
                      capitalize
                      text-gray-800
                      dark:text-white
                    ">
                      {module}
                    </span>


                    <span className="
                      text-xs
                      text-gray-500
                      dark:text-gray-400
                    ">
                      {selectedCount}/
                      {modulePermissions.length}
                    </span>

                  </button>


                  <button
                    type="button"
                    onClick={() =>
                      selectModule(
                        modulePermissions
                      )
                    }
                    disabled={disabled}
                    className="
                      text-xs
                      font-medium
                      text-blue-600
                      hover:text-blue-700
                      disabled:opacity-50
                    "
                  >
                    {allSelected
                      ? "Clear"
                      : "Select All"}
                  </button>

                </div>


                {/* Permissions */}

                {isOpen && (
                  <div className="
                    p-4
                    grid
                    sm:grid-cols-2
                    lg:grid-cols-3
                    gap-3
                  ">

                    {modulePermissions.map(
                      (permission) => {

                        const permissionId =
                          Number(
                            permission.id
                          );

                        const checked =
                          selectedIds.includes(
                            permissionId
                          );


                        return (
                          <label
                            key={permission.id}
                            className={`
                              flex
                              items-center
                              gap-3
                              p-3
                              rounded-lg
                              border
                              cursor-pointer
                              transition

                              ${
                                checked
                                  ? `
                                    border-blue-300
                                    bg-blue-50
                                    dark:border-blue-800
                                    dark:bg-blue-900/20
                                  `
                                  : `
                                    border-gray-200
                                    dark:border-gray-700
                                    hover:bg-gray-50
                                    dark:hover:bg-[#252B3B]
                                  `
                              }

                              ${
                                disabled
                                  ? "opacity-50 cursor-not-allowed"
                                  : ""
                              }
                            `}
                          >

                            <input
                              type="checkbox"
                              checked={checked}
                              disabled={disabled}
                              onChange={() =>
                                togglePermission(
                                  permissionId
                                )
                              }
                              className="
                                w-4
                                h-4
                                accent-blue-600
                              "
                            />


                            <div className="flex-1">

                              <p className="
                                text-sm
                                font-medium
                                text-gray-800
                                dark:text-gray-200
                              ">
                                {permission.name}
                              </p>

                              <p className="
                                text-xs
                                text-gray-400
                                mt-0.5
                              ">
                                {permission.code}
                              </p>

                            </div>


                            {checked && (
                              <Check
                                size={16}
                                className="text-blue-600"
                              />
                            )}

                          </label>
                        );

                      }
                    )}

                  </div>
                )}

              </div>
            );

          }
        )}

      </div>

    </div>
  );
};

export default PermissionSelector;