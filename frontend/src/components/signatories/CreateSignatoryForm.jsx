

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { createSignatory } from "../../api/signatoryApi";

const CreateSignatoryForm = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    first_name: "",
    last_name: "",
    email: "",
    phone: "",
    company: "",
    signatory_type: "INTERNAL",
  });
  const handleChange = (e) =>
    setFormData((p) => ({ ...p, [e.target.name]: e.target.value }));
  const validate = () => {
    if (!formData.first_name.trim())
      return (toast.error("First Name is required"), false);
    // if (!formData.last_name.trim())
    //   return (toast.error("Last Name is required"), false);
    if (!formData.email.trim())
      return (toast.error("Email is required"), false);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))
      return (toast.error("Enter a valid email"), false);
    if (!formData.phone.trim())
      return (toast.error("Phone is required"), false);
    if (!formData.company.trim())
      return (toast.error("Company is required"), false);
    return true;
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    try {
      setLoading(true);
      await createSignatory({
        email: formData.email,
        name: `${formData.first_name} ${formData.last_name}`.trim(),
        signatory_type: formData.signatory_type,
        phone: formData.phone,
        company: formData.company || null,
      });
      toast.success("Signatory created successfully");
      navigate("/signatories");
    } catch (err) {
      toast.error(err?.response?.data?.message || "Failed to create signatory");
    } finally {
      setLoading(false);
    }
  };
//   const c =
//     "w-full rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-[#1A1F2E] dark:text-white p-3";
        const c = `
            w-full
            rounded-xl
            border
            border-gray-300
            dark:border-gray-700

            bg-white
            dark:bg-[#1A1F2E]

            text-gray-900
            dark:text-white

            placeholder:text-gray-400
            dark:placeholder:text-gray-500

            p-3

            outline-none

            transition

            focus:border-blue-500
            focus:ring-2
            focus:ring-blue-500/20

            disabled:opacity-60
            disabled:cursor-not-allowed
            `;
  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white dark:bg-[#252B3B] rounded-2xl dark:border-gray-700 border-gray-200 border  shadow-lg p-5 md:p-8 sm:p-6 space-y-8"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="
                block
                mb-2
                font-semibold
                text-gray-700
                dark:text-gray-300
                ">First Name *</label>
          <input
            className={c}
            name="first_name"
            value={formData.first_name}
            onChange={handleChange}
            disabled={loading}
          />
        </div>
        <div>
          <label className="
            block
            mb-2
            font-semibold
            text-gray-700
            dark:text-gray-300
            ">Last Name </label>
          <input
            className={c}
            name="last_name"
            value={formData.last_name}
            onChange={handleChange}
            disabled={loading}
          />
        </div>
        <div>
          <label className="
            block
            mb-2
            font-semibold
            text-gray-700
            dark:text-gray-300
            ">Email *</label>
          <input
            className={c}
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            disabled={loading}
          />
        </div>
        <div>
          <label className="
            block
            mb-2
            font-semibold
            text-gray-700
            dark:text-gray-300
            ">Phone *</label>
          <input
            className={c}
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            disabled={loading}
          />
        </div>
        <div>
          <label className="
            block
            mb-2
            font-semibold
            text-gray-700
            dark:text-gray-300
            ">Company *</label>
          <input
            className={c}
            name="company"
            value={formData.company}
            onChange={handleChange}
            disabled={loading}
          />
        </div>
        <div>
          <label className="
            block
            mb-2
            font-semibold
            text-gray-700
            dark:text-gray-300
            ">Signatory Type *</label>
          <select
            className={c}
            name="signatory_type"
            value={formData.signatory_type}
            onChange={handleChange}
          >
            <option value="INTERNAL">INTERNAL</option>
            <option value="EXTERNAL">EXTERNAL</option>
          </select>
        </div>
      </div>
      <div className="flex
            flex-col
            sm:flex-row
            justify-end
            gap-4
            pt-4
            border-t
            border-gray-200
            dark:border-gray-700">
        <button type="button" onClick={() => navigate("/signatories")}
            className="
                w-full
                sm:w-auto

                px-6
                py-3

                rounded-xl

                border

                border-gray-300
                dark:border-gray-700

                bg-white
                dark:bg-[#1A1F2E]

                text-gray-700
                dark:text-white

                hover:bg-gray-100
                dark:hover:bg-[#31384B]

                transition
                "
                >
          Cancel
        </button>
        <button
          type="submit"
          disabled={loading}
          className="w-full
            sm:w-auto

            px-8
            py-3

            rounded-xl

            bg-blue-600

            hover:bg-blue-700

            text-white

            font-semibold

            transition

            disabled:opacity-50

            disabled:cursor-not-allowed"
        >
          {loading ? "Creating..." : "Create Signatory"}
        </button>
      </div>
    </form>
  );
};
export default CreateSignatoryForm;
