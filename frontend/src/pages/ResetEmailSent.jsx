import { Link, useLocation, useNavigate } from "react-router-dom";
import { Mail, ArrowLeft, RefreshCcw } from "lucide-react";
import AuthLayout from "../layout/AuthLayout";
import { forgotPassword } from "../api/authApi";
import { useState } from "react";

const ResetEmailSent = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const email = location.state?.email || "";

  const [loading, setLoading] = useState(false);

  const handleResend = async () => {
    if (!email) {
      alert("Email not found.");
      return;
    }

    try {
      setLoading(true);

      const response = await forgotPassword(email);

      alert(
        response.message ||
        "Reset email sent successfully."
      );
    } catch (error) {
      console.log(error);

      alert(
        error.response?.data?.message ||
        "Unable to resend email."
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
        max-w-xl
        bg-white
        dark:bg-[#252B3B]
        rounded-2xl
        shadow-xl
        p-8
        mx-4
        text-center
        "
      >

        <div
          className="
          w-24
          h-24
          mx-auto
          rounded-full
          bg-blue-100
          dark:bg-blue-900/20
          flex
          items-center
          justify-center
          "
        >
          <Mail
            size={42}
            className="text-blue-600"
          />
        </div>

        <h1
          className="
          mt-6
          text-3xl
          md:text-4xl
          font-bold
          dark:text-white
          "
        >
          Check Your Email
        </h1>

        <p
          className="
          mt-4
          text-gray-600
          dark:text-gray-300
          "
        >
          We've sent a password reset link to
        </p>

        <p
          className="
          mt-2
          font-semibold
          text-blue-700
          dark:text-blue-400
          break-all
          "
        >
          {email}
        </p>

        <p
          className="
          mt-6
          text-gray-500
          dark:text-gray-400
          "
        >
          Click the link inside the email to
          reset your password.

          <br />

          If you don't receive the email,
          check your spam folder.
        </p>

        <button
          onClick={handleResend}
          disabled={loading}
          className="
          mt-8
          w-full
          bg-blue-700
          hover:bg-blue-800
          text-white
          py-4
          rounded-xl
          font-semibold
          flex
          items-center
          justify-center
          gap-3
          transition
          disabled:opacity-50
          "
        >
          <RefreshCcw size={20} />

          {loading
            ? "Sending..."
            : "Resend Email"}
        </button>

        <button
          onClick={() =>
            navigate("/forgot-password")
          }
          className="
          mt-4
          w-full
          border
          border-gray-300
          dark:border-gray-600
          dark:text-white
          py-4
          rounded-xl
          flex
          items-center
          justify-center
          gap-2
          hover:bg-gray-100
          dark:hover:bg-[#1A1F2E]
          transition
          "
        >
          <ArrowLeft size={18} />

          Change Email
        </button>

        <div className="mt-8">

          <Link
            to="/"
            className="
            text-blue-700
            dark:text-blue-400
            font-semibold
            hover:underline
            "
          >
            Back to Login
          </Link>

        </div>

      </div>

    </AuthLayout>
  );
};

export default ResetEmailSent;