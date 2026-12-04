

import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { loginUser } from "../api/authApi";
import AuthLayout from "../layout/AuthLayout";


const Login = () => {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const response = await loginUser(formData);

      console.log("Login Response:", response);

      if (response.success) {
        localStorage.setItem(
          "access_token",
          response.data.access_token
        );

        localStorage.setItem(
          "refresh_token",
          response.data.refresh_token
        );

        localStorage.setItem(
          "user",
          JSON.stringify(response.data.user)
        );

        navigate("/dashboard");
      } else {
        alert(response.message);
      }
    } catch (error) {
      console.error(error);

      alert(
        error?.response?.data?.message ||
        "Login Failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout>
      <div
        className="
        w-full
        max-w-lg
        bg-white
        dark:bg-[#252B3B]
        rounded-2xl
        shadow-lg
        p-6
        md:p-8
        "
      >
        <h1
          className="
          text-3xl
          md:text-4xl
          font-bold
          text-center
          text-blue-600
          "
        >
          Welcome Back
        </h1>

        <p
          className="
          text-center
          text-gray-500
          dark:text-gray-400
          mt-2
          "
        >
          Sign in to continue
        </p>

        <form
          onSubmit={handleSubmit}
          className="mt-8 space-y-5"
        >
          <input
            type="email"
            name="email"
            placeholder="Enter Email"
            value={formData.email}
            onChange={handleChange}
            required
            className="
            w-full
            border
            border-gray-300
            dark:border-gray-600
            bg-white
            dark:bg-[#1A1F2E]
            dark:text-white
            p-4
            rounded-lg
            outline-none
            "
          />

          <input
            type="password"
            name="password"
            placeholder="Enter Password"
            value={formData.password}
            onChange={handleChange}
            required
            className="
            w-full
            border
            border-gray-300
            dark:border-gray-600
            bg-white
            dark:bg-[#1A1F2E]
            dark:text-white
            p-4
            rounded-lg
            outline-none
            "
          />

          <button
            type="submit"
            disabled={loading}
            className="
            w-full
            bg-blue-600
            hover:bg-blue-700
            text-white
            py-4
            rounded-lg
            font-semibold
            transition
            "
          >
            {loading
              ? "Signing In..."
              : "Login"}
          </button>

          <div
            className="
            mt-4
            p-4
            bg-blue-50
            dark:bg-blue-900/20
            rounded-lg
            border
            border-blue-200
            dark:border-blue-800
            "
          >
            <h3
              className="
              font-semibold
              text-blue-700
              dark:text-blue-400
              "
            >
              API Test Credentials
            </h3>

            <p className="text-sm mt-2">
              Email:
              admin@evolex.com
              
            </p>

            <p className="text-sm">
              Password: test@123

            </p>
          </div>

          <div
            className="
            flex
            justify-between
            text-sm
            "
          >
            {/* <Link
              to="/register"
              className="text-blue-600"
            >
              Create Account
            </Link> */}

            <Link
              to="/forgot-password"
              className="text-blue-600"
            >
              Forgot Password?
            </Link>
          </div>
        </form>
      </div>
    </AuthLayout>
  );
};

export default Login;