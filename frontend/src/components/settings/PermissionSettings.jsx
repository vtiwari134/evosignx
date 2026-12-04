import { useState } from "react";
import { Save } from "lucide-react";

const modules = [
  "Dashboard",
  "Documents",
  "Workflow",
  "Users",
  "Signatories",
  "Tracking",
  "Audit Logs",
  "Settings",
];

const PermissionSettings = () => {

  const [permissions, setPermissions] = useState({
    Admin: {
      Dashboard: true,
      Documents: true,
      Workflow: true,
      Users: true,
      Signatories: true,
      Tracking: true,
      "Audit Logs": true,
      Settings: true,
    },

    Manager: {
      Dashboard: true,
      Documents: true,
      Workflow: true,
      Users: false,
      Signatories: true,
      Tracking: true,
      "Audit Logs": false,
      Settings: false,
    },

    Employee: {
      Dashboard: true,
      Documents: true,
      Workflow: false,
      Users: false,
      Signatories: false,
      Tracking: false,
      "Audit Logs": false,
      Settings: false,
    },
  });

  const togglePermission = (role, module) => {
    setPermissions({
      ...permissions,
      [role]: {
        ...permissions[role],
        [module]: !permissions[role][module],
      },
    });
  };

  const handleSave = () => {
    alert("Permissions API will be integrated later.");
  };

  return (
    <div className="bg-white dark:bg-[#252B3B] rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm">

      {/* Header */}

      <div className="px-8 py-6 border-b border-gray-200 dark:border-gray-700">

        <h2 className="text-2xl font-bold dark:text-white">
          User Permissions
        </h2>

        <p className="mt-2 text-gray-500 dark:text-gray-400">
          Configure role-based access across the application.
        </p>

      </div>

      {/* Table */}

      <div className="overflow-x-auto">

        <table className="w-full min-w-[700px]">

          <thead className="bg-gray-100 dark:bg-[#1A1F2E]">

            <tr>

              <th className="text-left p-4 dark:text-white">
                Module
              </th>

              <th className="text-center p-4 dark:text-white">
                Admin
              </th>

              <th className="text-center p-4 dark:text-white">
                Manager
              </th>

              <th className="text-center p-4 dark:text-white">
                Employee
              </th>

            </tr>

          </thead>

          <tbody>

            {modules.map((module) => (

              <tr
                key={module}
                className="border-t border-gray-200 dark:border-gray-700"
              >

                <td className="p-4 font-medium dark:text-white">
                  {module}
                </td>

                {["Admin", "Manager", "Employee"].map((role) => (

                  <td
                    key={role}
                    className="text-center p-4"
                  >

                    <input
                      type="checkbox"
                      checked={permissions[role][module]}
                      onChange={() =>
                        togglePermission(role, module)
                      }
                      className="w-5 h-5 accent-blue-600 cursor-pointer"
                    />

                  </td>

                ))}

              </tr>

            ))}

          </tbody>

        </table>

      </div>

      {/* Footer */}

      <div className="border-t border-gray-200 dark:border-gray-700 px-8 py-5 flex justify-end">

        <button
          onClick={handleSave}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg"
        >

          <Save size={18} />

          Save Permissions

        </button>

      </div>

    </div>
  );
};

export default PermissionSettings;