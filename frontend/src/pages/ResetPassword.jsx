import { useState } from "react";
import {
  useNavigate,
  useSearchParams,
} from "react-router-dom";

import AuthLayout from "../layout/AuthLayout";
import { resetPassword } from "../api/authApi";

const ResetPassword = () => {

  const navigate = useNavigate();

  const [searchParams] = useSearchParams();

  const token = searchParams.get("token");

  const [formData, setFormData] = useState({
    new_password: "",
    confirm_password: "",
  });

  const [loading, setLoading] =
    useState(false);

  const [error, setError] =
    useState("");

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]:
        e.target.value,
    });

  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    setError("");

    if (
      formData.new_password !==
      formData.confirm_password
    ) {

      setError(
        "Passwords do not match."
      );

      return;
    }

    if (!token) {

      setError(
        "Reset token not found."
      );

      return;
    }

    try {

      setLoading(true);

      const response =
        await resetPassword(
          token,
          formData.new_password
        );

      alert(
        response.message ||
          "Password Updated Successfully"
      );

      navigate("/");

    } catch (err) {

      console.log(err);

      setError(
        err.response?.data?.message ||
          "Unable to reset password."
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
        rounded-2xl
        shadow-xl
        p-8
        w-full
        max-w-xl
        mx-4
        "
      >

        <h1
          className="
          text-4xl
          font-bold
          text-center
          dark:text-white
          "
        >
          Reset Password
        </h1>

        <p
          className="
          mt-4
          text-center
          text-gray-500
          dark:text-gray-400
          "
        >
          Create a new password for your account.
        </p>

        <form
          onSubmit={handleSubmit}
          className="mt-8 space-y-5"
        >

          <div>

            <label
              className="
              block
              mb-2
              font-medium
              dark:text-white
              "
            >
              New Password
            </label>

            <input
              type="password"
              name="new_password"
              value={
                formData.new_password
              }
              onChange={
                handleChange
              }
              required
              className="
              w-full
              border
              rounded-xl
              p-4
              dark:bg-[#1A1F2E]
              dark:border-gray-600
              dark:text-white
              "
            />

          </div>

          <div>

            <label
              className="
              block
              mb-2
              font-medium
              dark:text-white
              "
            >
              Confirm Password
            </label>

            <input
              type="password"
              name="confirm_password"
              value={
                formData.confirm_password
              }
              onChange={
                handleChange
              }
              required
              className="
              w-full
              border
              rounded-xl
              p-4
              dark:bg-[#1A1F2E]
              dark:border-gray-600
              dark:text-white
              "
            />

          </div>

          {error && (

            <div
              className="
              bg-red-100
              text-red-600
              rounded-lg
              p-3
              "
            >
              {error}
            </div>

          )}

          <button
            type="submit"
            disabled={loading}
            className="
            w-full
            bg-blue-700
            hover:bg-blue-800
            text-white
            py-4
            rounded-xl
            font-semibold
            transition
            disabled:opacity-50
            "
          >
            {loading
              ? "Updating..."
              : "Update Password"}
          </button>

        </form>

      </div>

    </AuthLayout>

  );
};

export default ResetPassword;