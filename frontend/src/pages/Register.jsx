
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthLayout from "../layout/AuthLayout";
import { createUser } from "../api/authApi";

const Register = () => {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    first_name: "",
    last_name: "",
    username: "",
    email: "",
    phone: "",
    password: "",
    role_ids: [1],
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleRoleChange = (e) => {
    setFormData({
      ...formData,
      role_ids: [Number(e.target.value)],
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const response = await createUser(formData);

      console.log(response);
      console.log("PAYLOAD:", formData);

      alert("User Created Successfully");

      navigate("/dashboard");
    } catch (error) {
      console.log(error);
      console.log("FULL ERROR:", error);
      console.log("RESPONSE:", error.response);
      console.log("DATA:", error.response?.data);

      alert(
        JSON.stringify(error.response?.data)
      );

      alert(
        error?.response?.data?.message ||
          "Failed to Create User"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout>
      <div
        className="
        bg-white
        dark:bg-[#252B3B]
        p-8
        rounded-xl
        shadow-md
        w-full
        max-w-[700px]
        mx-4
        "
      >
        <h1
          className="
          text-3xl
          md:text-5xl
          font-bold
          text-center
          dark:text-white
          "
        >
          Create User Account
        </h1>

        <p
          className="
          text-center
          text-gray-500
          dark:text-gray-400
          mt-4
          "
        >
          Add a new user to the system
        </p>

        <form
          onSubmit={handleSubmit}
          className="mt-8 space-y-4"
        >
          <div className="grid md:grid-cols-2 gap-4">

            <input
              type="text"
              name="first_name"
              placeholder="First Name"
              value={formData.first_name}
              onChange={handleChange}
              className="
              w-full
              border
              rounded-md
              p-4
              dark:bg-[#1A1F2E]
              dark:border-gray-600
              dark:text-white
              "
              required
            />

            <input
              type="text"
              name="last_name"
              placeholder="Last Name"
              value={formData.last_name}
              onChange={handleChange}
              className="
              w-full
              border
              rounded-md
              p-4
              dark:bg-[#1A1F2E]
              dark:border-gray-600
              dark:text-white
              "
              required
            />

          </div>

          <input
            type="text"
            name="username"
            placeholder="Username"
            value={formData.username}
            onChange={handleChange}
            className="
            w-full
            border
            rounded-md
            p-4
            dark:bg-[#1A1F2E]
            dark:border-gray-600
            dark:text-white
            "
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
            className="
            w-full
            border
            rounded-md
            p-4
            dark:bg-[#1A1F2E]
            dark:border-gray-600
            dark:text-white
            "
            required
          />

          <input
            type="tel"
            name="phone"
            placeholder="Phone Number"
            value={formData.phone}
            onChange={handleChange}
            className="
            w-full
            border
            rounded-md
            p-4
            dark:bg-[#1A1F2E]
            dark:border-gray-600
            dark:text-white
            "
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            className="
            w-full
            border
            rounded-md
            p-4
            dark:bg-[#1A1F2E]
            dark:border-gray-600
            dark:text-white
            "
            required
          />

          <select
            onChange={handleRoleChange}
            className="
            w-full
            border
            rounded-md
            p-4
            dark:bg-[#1A1F2E]
            dark:border-gray-600
            dark:text-white
            "
          >
            <option value="1">Admin</option>
            <option value="2">Manager</option>
            <option value="3">User</option>
          </select>

          <button
            type="submit"
            disabled={loading}
            className="
            w-full
            bg-blue-700
            hover:bg-blue-800
            text-white
            py-4
            rounded-md
            text-lg
            font-semibold
            "
          >
            {loading
              ? "Creating User..."
              : "Create User"}
          </button>

          <div className="text-center mt-4">

            Already have an account?{" "}

            <Link
              to="/"
              className="
              text-blue-700
              dark:text-blue-400
              font-semibold
              "
            >
              Sign In
            </Link>

          </div>

        </form>
      </div>
    </AuthLayout>
  );
};

export default Register;