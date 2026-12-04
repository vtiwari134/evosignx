import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Plus } from "lucide-react";

import DashboardLayout from "../layout/DashboardLayout";
import BackButton from "../components/common/BackButton";
import SearchUser from "../components/users/SearchUser";
import UserTable from "../components/users/UserTable";

import {
  getUsers,
  searchUsers,
} from "../api/userApi";

const Users = () => {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");

  // Load all users when page opens
  useEffect(() => {
    loadUsers();
  }, []);

  // Search users only when something is typed
  useEffect(() => {
    // If search box is empty, reload all users
    if (search.trim() === "") {
      loadUsers();
      return;
    }

    const delay = setTimeout(() => {
      loadUsers(search);
    }, 500);

    return () => clearTimeout(delay);
  }, [search]);

  const loadUsers = async (query = "") => {
    try {
      let response;

      if (query.trim() === "") {
        response = await getUsers();
      } else {
        response = await searchUsers(query);
      }

      // console.log("API RESPONSE:", response);
      console.log("API RESPONSE:", response);
      console.log("USERS:", response.data);

      console.log("USERS DATA");

      response.data.forEach((user) => {
        console.log({
          id: user.id,
          first_name: user.first_name,
          last_name: user.last_name,
          email: user.email,
        });
      });

      setUsers(response.data || []);
    } catch (error) {
      console.error("User API Error:", error);
    }
  };

  return (
    <DashboardLayout>
      <div className="max-w-7xl mx-auto">

        <BackButton />

        <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">

          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              User Management
            </h1>

            <p className="text-gray-500 dark:text-gray-400 mt-2">
              Manage all users in your organization.
            </p>
          </div>

          <Link
            to="/users/create"
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-lg shadow-md transition"
          >
            <Plus size={20} />
            Create User
          </Link>

        </div>

        <SearchUser
          search={search}
          setSearch={setSearch}
        />

        <UserTable
          users={users}
          loadUsers={loadUsers}
        />

      </div>
    </DashboardLayout>
  );
};

export default Users;