import { useState } from "react";
import { changePassword } from "../../api/userApi";

const ChangePasswordForm = () => {

  const [formData, setFormData] = useState({
    current_password: "",
    new_password: "",
    confirm_password: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {

    setFormData({

      ...formData,

      [e.target.name]: e.target.value,

    });

  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    if (
      formData.new_password !==
      formData.confirm_password
    ) {

      alert("Passwords do not match.");

      return;

    }

    try {

      setLoading(true);

      const response = await changePassword({

        current_password:
          formData.current_password,

        new_password:
          formData.new_password,

      });

      console.log(response);

      alert("Password changed successfully.");

      setFormData({

        current_password: "",

        new_password: "",

        confirm_password: "",

      });

    } catch (error) {

      console.log(error);

      alert("Unable to change password.");

    } finally {

      setLoading(false);

    }

  };

  return (

    <form
      onSubmit={handleSubmit}
      className="
      bg-white
      dark:bg-[#252B3B]
      rounded-2xl
      shadow-lg
      p-8
      space-y-6
      "
    >

      <div>

        <label className="block mb-2 font-medium dark:text-white">

          Current Password

        </label>

        <input
          type="password"
          name="current_password"
          value={formData.current_password}
          onChange={handleChange}
          className="w-full border rounded-lg p-3 bg-white dark:bg-[#1A1F2E] dark:border-gray-700 dark:text-white"
        />

      </div>

      <div>

        <label className="block mb-2 font-medium dark:text-white">

          New Password

        </label>

        <input
          type="password"
          name="new_password"
          value={formData.new_password}
          onChange={handleChange}
          className="w-full border rounded-lg p-3 bg-white dark:bg-[#1A1F2E] dark:border-gray-700 dark:text-white"
        />

      </div>

      <div>

        <label className="block mb-2 font-medium dark:text-white">

          Confirm Password

        </label>

        <input
          type="password"
          name="confirm_password"
          value={formData.confirm_password}
          onChange={handleChange}
          className="w-full border rounded-lg p-3 bg-white dark:bg-[#1A1F2E] dark:border-gray-700 dark:text-white"
        />

      </div>

      <button
        type="submit"
        disabled={loading}
        className="
        bg-blue-600
        hover:bg-blue-700
        text-white
        px-8
        py-3
        rounded-lg
        disabled:opacity-50
        "
      >

        {loading
          ? "Updating..."
          : "Change Password"}

      </button>

    </form>

  );

};

export default ChangePasswordForm;