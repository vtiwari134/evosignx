


import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthLayout from "../layout/AuthLayout";
import { forgotPassword } from "../api/authApi";

const ForgotPassword = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");

  const [loading, setLoading] = useState(false);

  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");

    try {
      setLoading(true);

      const response = await forgotPassword(email);

      console.log(response);

      /*
        Backend Response

        {
          success:true,
          message:
          "If the email exists,
           a reset link has been sent."
        }
      */

      navigate("/reset-email-sent", {
        state: {
          email,
        },
      });

    } catch (err) {

      console.log(err);

      setError(
        err.response?.data?.message ||
        "Unable to send reset email."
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
        mx-4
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
          dark:text-white
          "
        >
          Forgot Password
        </h1>

        <p
          className="
          mt-3
          text-center
          text-gray-500
          dark:text-gray-400
          "
        >
          Enter your registered email address.
          We'll send you a password reset link.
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
              dark:text-gray-200
              "
            >
              Email Address
            </label>

            <input
              type="email"
              required
              value={email}
              onChange={(e) =>
                setEmail(e.target.value)
              }
              placeholder="john@company.com"
              className="
              w-full
              p-4
              rounded-xl
              border
              border-gray-300
              dark:border-gray-600
              dark:bg-[#1A1F2E]
              dark:text-white
              focus:outline-none
              focus:ring-2
              focus:ring-blue-600
              "
            />

          </div>

          {error && (

            <div
              className="
              bg-red-100
              text-red-600
              p-3
              rounded-lg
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
            transition
            text-white
            py-4
            rounded-xl
            font-semibold
            disabled:opacity-60
            "
          >
            {loading
              ? "Sending..."
              : "Send Reset Link"}
          </button>

        </form>

        <div className="mt-8 text-center">

          <Link
            to="/"
            className="
            text-blue-700
            dark:text-blue-400
            font-semibold
            hover:underline
            "
          >
            ← Back to Login
          </Link>

        </div>

      </div>

    </AuthLayout>
  );
};

export default ForgotPassword;