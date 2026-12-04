import {
  Eye,
  Pencil,
  UserCheck,
  UserX,
  Trash2,
} from "lucide-react";

import { Link } from "react-router-dom";

import {
  activateUser,
  deactivateUser,
  deleteUser,
} from "../../api/userApi";

const UserTable = ({ users, loadUsers }) => {
  const handleActivate = async (id) => {
    try {
      await activateUser(id);

      alert("User Activated Successfully");

      loadUsers();
    } catch (error) {
      console.log(error);

      alert("Failed to activate user");
    }
  };

  const handleDeactivate = async (id) => {
    try {
      await deactivateUser(id);

      alert("User Deactivated Successfully");

      loadUsers();
    } catch (error) {
      console.log(error);

      alert("Failed to deactivate user");
    }
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this user?"
    );

    if (!confirmDelete) return;

    try {
      await deleteUser(id);

      alert("User Deleted Successfully");

      loadUsers();
    } catch (error) {
      console.log(error);

      alert("Failed to delete user");
    }
  };

  console.log("UserTable Props:", users);

  return (
    <div className="bg-white dark:bg-[#252B3B] rounded-xl shadow overflow-hidden">
      <table className="w-full">
        <thead className="bg-gray-100 dark:bg-[#1A1F2E]">
          <tr>
            <th className="text-left p-4 dark:text-white">Name</th>

            <th className="text-left p-4 dark:text-white">Email</th>

            <th className="text-left p-4 dark:text-white">Phone</th>

            <th className="text-left p-4 dark:text-white">Role</th>

            <th className="text-left p-4 dark:text-white">Status</th>

            <th className="text-center p-4 dark:text-white">
              Actions
            </th>
          </tr>
        </thead>

        <tbody>
          {users.length > 0 ? (
            users.map((user) => (
              
              <tr
                key={user.id}
                className="border-t border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-[#31384B]"
              >
                <td className="p-4 text-gray-900 dark:text-white font-medium">
                  {user.first_name} {user.last_name}
                </td>

                <td className="p-4 text-gray-700 dark:text-gray-300">
                  {user.email}
                </td>

                <td className="p-4 text-gray-700 dark:text-gray-300">
                  {user.phone || "-"}
                </td>

                <td className="p-4">
                  <span className="px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-sm">
                    {user.roles?.[0]?.name ||
                      user.role?.name ||
                      user.role ||
                      "N/A"}
                  </span>
                </td>

                <td className="p-4">
                  <span
                    className={`px-3 py-1 rounded-full text-sm ${
                      user.is_active
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {user.is_active
                      ? "Active"
                      : "Inactive"}
                  </span>
                </td>

                <td className="p-4">
                  <div className="flex justify-center items-center gap-4">
                    <Link
                      to={`/users/${user.id}`}
                      title="View User"
                    >
                      <Eye
                        size={18}
                        className="text-blue-600 hover:text-blue-800 transition"
                      />
                    </Link>

                    <Link
                      to={`/users/${user.id}/edit`}
                      title="Edit User"
                    >
                      <Pencil
                        size={18}
                        className="text-green-600 hover:text-green-800 transition"
                      />
                    </Link>

                    <button
                      title="Activate User"
                      onClick={() =>
                        handleActivate(user.id)
                      }
                    >
                      <UserCheck
                        size={18}
                        className="text-emerald-600 hover:text-emerald-800 transition"
                      />
                    </button>

                    <button
                      title="Deactivate User"
                      onClick={() =>
                        handleDeactivate(user.id)
                      }
                    >
                      <UserX
                        size={18}
                        className="text-yellow-600 hover:text-yellow-800 transition"
                      />
                    </button>

                    <button
                      title="Delete User"
                      onClick={() =>
                        handleDelete(user.id)
                      }
                    >
                      <Trash2
                        size={18}
                        className="text-red-600 hover:text-red-800 transition"
                      />
                    </button>
                  </div>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td
                colSpan="6"
                className="text-center py-8 text-gray-500 dark:text-gray-400"
              >
                No users found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default UserTable;