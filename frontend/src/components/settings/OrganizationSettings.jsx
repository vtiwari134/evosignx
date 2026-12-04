import { useState } from "react";
import { Save, Upload } from "lucide-react";

const OrganizationSettings = () => {
  const [organization, setOrganization] = useState({
    companyName: "Alpha Corporation",
    website: "https://www.alphacorp.com",
    email: "support@alphacorp.com",
    phone: "+91 9876543210",
    gst: "27ABCDE1234F1Z5",
    address:
      "Alpha Tower, MG Road, Bengaluru, Karnataka, India",
  });

  const handleChange = (e) => {
    setOrganization({
      ...organization,
      [e.target.name]: e.target.value,
    });
  };

  const handleSave = () => {
    alert("Organization API will be integrated later.");
  };

  return (
    <div className="bg-white dark:bg-[#252B3B] rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm">

      {/* Header */}

      <div className="px-8 py-6 border-b border-gray-200 dark:border-gray-700">

        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
          Organization Settings
        </h2>

        <p className="mt-2 text-gray-500 dark:text-gray-400">
          Manage company information and branding.
        </p>

      </div>

      {/* Body */}

      <div className="p-8">

        {/* Logo */}

        <div className="mb-8">

          <label className="block mb-3 font-medium dark:text-white">
            Company Logo
          </label>

          <div className="flex items-center gap-6">

            <div className="w-24 h-24 rounded-xl bg-gray-100 dark:bg-[#1A1F2E] border border-gray-300 dark:border-gray-700 flex items-center justify-center">

              <span className="text-3xl font-bold text-blue-600">
                A
              </span>

            </div>

            <button
              className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-lg"
            >

              <Upload size={18} />

              Upload Logo

            </button>

          </div>

        </div>

        {/* Form */}

        <div className="grid md:grid-cols-2 gap-6">

          <div>

            <label className="block mb-2 font-medium dark:text-white">
              Company Name
            </label>

            <input
              type="text"
              name="companyName"
              value={organization.companyName}
              onChange={handleChange}
              className="w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-[#1A1F2E] dark:text-white p-3"
            />

          </div>

          <div>

            <label className="block mb-2 font-medium dark:text-white">
              Website
            </label>

            <input
              type="text"
              name="website"
              value={organization.website}
              onChange={handleChange}
              className="w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-[#1A1F2E] dark:text-white p-3"
            />

          </div>

          <div>

            <label className="block mb-2 font-medium dark:text-white">
              Support Email
            </label>

            <input
              type="email"
              name="email"
              value={organization.email}
              onChange={handleChange}
              className="w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-[#1A1F2E] dark:text-white p-3"
            />

          </div>

          <div>

            <label className="block mb-2 font-medium dark:text-white">
              Phone Number
            </label>

            <input
              type="text"
              name="phone"
              value={organization.phone}
              onChange={handleChange}
              className="w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-[#1A1F2E] dark:text-white p-3"
            />

          </div>

          <div>

            <label className="block mb-2 font-medium dark:text-white">
              GST / Tax ID
            </label>

            <input
              type="text"
              name="gst"
              value={organization.gst}
              onChange={handleChange}
              className="w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-[#1A1F2E] dark:text-white p-3"
            />

          </div>

        </div>

        <div className="mt-6">

          <label className="block mb-2 font-medium dark:text-white">
            Company Address
          </label>

          <textarea
            rows="4"
            name="address"
            value={organization.address}
            onChange={handleChange}
            className="w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-[#1A1F2E] dark:text-white p-3"
          />

        </div>

      </div>

      {/* Footer */}

      <div className="border-t border-gray-200 dark:border-gray-700 px-8 py-5 flex justify-end">

        <button
          onClick={handleSave}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg"
        >

          <Save size={18} />

          Save Organization

        </button>

      </div>

    </div>
  );
};

export default OrganizationSettings;