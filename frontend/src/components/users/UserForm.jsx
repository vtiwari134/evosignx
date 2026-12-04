

import { useEffect, useState } from "react";
import { createUser, getRoles } from "../../api/userApi";
import { useNavigate } from "react-router-dom";

const UserForm = () => {
  const [roles, setRoles] = useState([]);
  const [loadingRoles, setLoadingRoles] = useState(true);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    first_name: "",
    last_name: "",
    username: "",
    email: "",
    phone: "",
    password: "",
    role_ids: [],
  });

  useEffect(() => {
    loadRoles();
  }, []);

  const loadRoles = async () => {
    try {
      const response = await getRoles();

      console.log("Roles API Response:", response);

      setRoles(response.data || []);
    } catch (error) {
      console.error("Failed to load roles");

      if (error.response) {
        console.log(error.response.data);
      } else {
        console.log(error);
      }
    } finally {
      setLoadingRoles(false);
    }
  };

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleRoleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      role_ids: e.target.value ? [e.target.value] : [],
    }));
  };

  const resetForm = () => {
    setFormData({
      first_name: "",
      last_name: "",
      username: "",
      email: "",
      phone: "",
      password: "",
      role_ids: [],
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);

    const payload = {
      ...formData,

      // Backend requires this field
      full_name: `${formData.first_name} ${formData.last_name}`.trim(),
    };

    console.log("========== REQUEST BODY ==========");
    console.log(payload);

    try {
      const response = await createUser(payload);

      console.log("Create User Response");
      console.log(response);

      alert("User Created Successfully");

      resetForm();

      navigate("/users");
    } catch (error) {
      console.log("========== CREATE USER ERROR ==========");

      if (error.response) {
        console.log("Status:", error.response.status);
        console.log("Response:", error.response.data);

        if (error.response.data?.detail) {
          error.response.data.detail.forEach((item) => {
            console.log(item.msg);
          });

          alert(
            error.response.data.detail
              .map((item) => item.msg)
              .join("\n")
          );
        } else {
          alert("Unable to create user");
        }
      } else {
        console.log(error);
        alert("Something went wrong");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white dark:bg-[#252B3B] rounded-xl shadow p-8 space-y-6"
    >
      {/* First Name & Last Name */}

      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <label className="block mb-2 font-medium dark:text-white">
            First Name <span className="text-red-500">*</span>
          </label>

          <input
            type="text"
            name="first_name"
            value={formData.first_name}
            onChange={handleChange}
            required
            className="w-full border rounded-lg p-3 bg-white dark:bg-[#1A1F2E] dark:border-gray-700 dark:text-white"
          />
        </div>

        <div>
          <label className="block mb-2 font-medium dark:text-white">
            Last Name <span className="text-red-500">*</span>
          </label>

          <input
            type="text"
            name="last_name"
            value={formData.last_name}
            onChange={handleChange}
            required
            className="w-full border rounded-lg p-3 bg-white dark:bg-[#1A1F2E] dark:border-gray-700 dark:text-white"
          />
        </div>
      </div>

      {/* Username & Email */}

      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <label className="block mb-2 font-medium dark:text-white">
            Username <span className="text-red-500">*</span>
          </label>

          <input
            type="text"
            name="username"
            value={formData.username}
            onChange={handleChange}
            className="w-full border rounded-lg p-3 bg-white dark:bg-[#1A1F2E] dark:border-gray-700 dark:text-white"
          />
        </div>

        <div>
          <label className="block mb-2 font-medium dark:text-white">
            Email <span className="text-red-500">*</span>
          </label>

          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full border rounded-lg p-3 bg-white dark:bg-[#1A1F2E] dark:border-gray-700 dark:text-white"
          />
        </div>
      </div>

      {/* Phone & Password */}

      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <label className="block mb-2 font-medium dark:text-white">
            Phone <span className="text-red-500">*</span>
          </label>

          <input
            type="text"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            required
            className="w-full border rounded-lg p-3 bg-white dark:bg-[#1A1F2E] dark:border-gray-700 dark:text-white"
          />
        </div>

        <div>
          <label className="block mb-2 font-medium dark:text-white">
            Password <span className="text-red-500">*</span>
          </label>

          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            required
            placeholder="Example: Password@123"
            className="w-full border rounded-lg p-3 bg-white dark:bg-[#1A1F2E] dark:border-gray-700 dark:text-white"
          />
        </div>
      </div>

      {/* Role */}

      <div>
        <label className="block mb-2 font-medium dark:text-white">
          Role <span className="text-red-500">*</span>
        </label>

        <select
          value={formData.role_ids[0] || ""}
          onChange={handleRoleChange}
          required
          className="w-full border rounded-lg p-3 bg-white dark:bg-[#1A1F2E] dark:border-gray-700 dark:text-white"
        >
          <option value="">
            {loadingRoles ? "Loading Roles..." : "Select Role"}
          </option>

          {roles.map((role) => (
            <option key={role.id} value={role.id}>
              {role.name}
            </option>
          ))}
        </select>
      </div>

      {/* Submit */}

      <button
        type="submit"
        disabled={loading}
        className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-500 text-white px-8 py-3 rounded-lg transition"
      >
        {loading ? "Creating User..." : "Create User"}
      </button>
    </form>
  );
};

export default UserForm;